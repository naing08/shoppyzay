import { Observable, ApolloLink, Operation, NextLink, FetchResult, Observer } from '@apollo/client';
import { getTokens } from '../auth';

interface OperationQueueEntry {
  operation: Operation;
  forward: NextLink;
  observer: Observer<FetchResult>;
  subscription?: { unsubscribe: () => void };
}

export default class QueueLink extends ApolloLink {
  private queuedRequests: OperationQueueEntry[] = [];

  private isQueuing = false;

  public consumeQueue(): void {
    const { accessToken } = getTokens();
    this.queuedRequests.forEach(({ operation, forward, observer }) => {
      const { oldHeaders, ...oldContext } = operation.getContext();
      operation.setContext({
        ...oldContext,
        headers: {
          ...oldHeaders,
          authorization: `Bearer ${accessToken}`,
        },
      });
      forward(operation).subscribe(observer);
    });
    this.queuedRequests = [];
  }

  public enqueue(entry: OperationQueueEntry) {
    this.queuedRequests.push(entry);
  }

  private cancelOperation(entry: OperationQueueEntry) {
    this.queuedRequests = this.queuedRequests.filter((e) => e !== entry);
  }

  public on() {
    this.isQueuing = true;
  }

  public off() {
    this.isQueuing = false;
    this.consumeQueue();
  }

  public isOn() {
    return this.isQueuing;
  }

  public request(operation: Operation, forward: NextLink): Observable<FetchResult> {
    if (!this.isQueuing) {
      return forward(operation);
    }

    return new Observable((observer) => {
      const operationEntry = { operation, forward, observer };
      this.enqueue(operationEntry);
      return () => this.cancelOperation(operationEntry);
    });
  }
}
