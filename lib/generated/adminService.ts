import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  ConnectionCursor: { input: string; output: string; }
  DateTime: { input: string; output: string; }
  Upload: { input: File; output: File; }
};

export type AdminUser = {
  __typename?: 'AdminUser';
  _id: Scalars['String']['output'];
  companyId: Scalars['String']['output'];
  role: Scalars['String']['output'];
  username: Scalars['String']['output'];
};

/** Admin User Role */
export enum AdminUserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export type BooleanFieldComparison = {
  is?: InputMaybe<Scalars['Boolean']['input']>;
  isNot?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Brand = {
  __typename?: 'Brand';
  _id: Scalars['ID']['output'];
  code: Scalars['String']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  image_url?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  products: Array<Product>;
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type BrandCodeFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type BrandFilter = {
  _id?: InputMaybe<Brand_IdFilterComparison>;
  and?: InputMaybe<Array<BrandFilter>>;
  code?: InputMaybe<BrandCodeFilterComparison>;
  companyId?: InputMaybe<StringFieldComparison>;
  name?: InputMaybe<BrandNameFilterComparison>;
  or?: InputMaybe<Array<BrandFilter>>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type BrandNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type BrandOffsetConnection = {
  __typename?: 'BrandOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Brand>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type BrandSort = {
  direction: SortDirection;
  field: BrandSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum BrandSortFields {
  _id = '_id',
  code = 'code',
  companyId = 'companyId',
  name = 'name',
  status = 'status'
}

export type Brand_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Category = {
  __typename?: 'Category';
  _id: Scalars['ID']['output'];
  code: Scalars['String']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  image_url?: Maybe<Scalars['String']['output']>;
  mainCategory?: Maybe<Category>;
  mainCategoryId?: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
  products: Array<Product>;
  status: Scalars['Boolean']['output'];
  subCategories: Array<Category>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type CategoryCodeFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CategoryFilter = {
  _id?: InputMaybe<Category_IdFilterComparison>;
  and?: InputMaybe<Array<CategoryFilter>>;
  code?: InputMaybe<CategoryCodeFilterComparison>;
  companyId?: InputMaybe<StringFieldComparison>;
  mainCategoryId?: InputMaybe<CategoryMainCategoryIdFilterComparison>;
  name?: InputMaybe<CategoryNameFilterComparison>;
  or?: InputMaybe<Array<CategoryFilter>>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type CategoryMainCategoryIdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  is?: InputMaybe<Scalars['Boolean']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type CategoryNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CategoryOffsetConnection = {
  __typename?: 'CategoryOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Category>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type CategoryPath = {
  __typename?: 'CategoryPath';
  _id: Scalars['ID']['output'];
  code: Scalars['String']['output'];
  level: Scalars['Float']['output'];
  name: Scalars['String']['output'];
};

export type CategorySort = {
  direction: SortDirection;
  field: CategorySortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum CategorySortFields {
  _id = '_id',
  code = 'code',
  companyId = 'companyId',
  mainCategoryId = 'mainCategoryId',
  name = 'name',
  status = 'status'
}

export type Category_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type ChatMessage = {
  __typename?: 'ChatMessage';
  _id: Scalars['ID']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  conversation: Conversation;
  conversationId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  message: Scalars['String']['output'];
  messageDate: Scalars['DateTime']['output'];
  messageId: Scalars['String']['output'];
  page: Page;
  pageId: Scalars['String']['output'];
  recipientId: Scalars['String']['output'];
  recipientName: Scalars['String']['output'];
  senderId: Scalars['String']['output'];
  senderName: Scalars['String']['output'];
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  verb: Scalars['String']['output'];
};

export type ChatMessageCreatedAtFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ChatMessageFilter = {
  _id?: InputMaybe<ChatMessage_IdFilterComparison>;
  and?: InputMaybe<Array<ChatMessageFilter>>;
  conversationId?: InputMaybe<StringFieldComparison>;
  createdAt?: InputMaybe<ChatMessageCreatedAtFilterComparison>;
  or?: InputMaybe<Array<ChatMessageFilter>>;
};

export type ChatMessageOffsetConnection = {
  __typename?: 'ChatMessageOffsetConnection';
  /** Array of nodes. */
  nodes: Array<ChatMessage>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type ChatMessageSort = {
  direction: SortDirection;
  field: ChatMessageSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum ChatMessageSortFields {
  _id = '_id',
  conversationId = 'conversationId',
  createdAt = 'createdAt'
}

export type ChatMessage_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Comment = {
  __typename?: 'Comment';
  _id: Scalars['ID']['output'];
  commentDate: Scalars['DateTime']['output'];
  commentId: Scalars['String']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  facebookId: Scalars['String']['output'];
  facebookName: Scalars['String']['output'];
  liveVideo: LiveVideo;
  liveVideoId: Scalars['String']['output'];
  message: Scalars['String']['output'];
  post: Post;
  postId: Scalars['String']['output'];
  saleId?: Maybe<Scalars['String']['output']>;
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  verb: Scalars['String']['output'];
};

export type CommentCommentDateFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CommentCommentIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CommentFilter = {
  _id?: InputMaybe<Comment_IdFilterComparison>;
  and?: InputMaybe<Array<CommentFilter>>;
  commentDate?: InputMaybe<CommentCommentDateFilterComparison>;
  commentId?: InputMaybe<CommentCommentIdFilterComparison>;
  companyId?: InputMaybe<StringFieldComparison>;
  liveVideoId?: InputMaybe<CommentLiveVideoIdFilterComparison>;
  message?: InputMaybe<CommentMessageFilterComparison>;
  or?: InputMaybe<Array<CommentFilter>>;
  postId?: InputMaybe<CommentPostIdFilterComparison>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type CommentLiveVideoIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CommentMessageFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CommentOffsetConnection = {
  __typename?: 'CommentOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Comment>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type CommentPostIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CommentSort = {
  direction: SortDirection;
  field: CommentSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum CommentSortFields {
  _id = '_id',
  commentDate = 'commentDate',
  commentId = 'commentId',
  companyId = 'companyId',
  liveVideoId = 'liveVideoId',
  message = 'message',
  postId = 'postId',
  status = 'status'
}

export type Comment_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Company = {
  __typename?: 'Company';
  _id: Scalars['ID']['output'];
  address: Scalars['String']['output'];
  brands?: Maybe<Array<Brand>>;
  code: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  customers: Array<Customer>;
  name: Scalars['String']['output'];
  pageId?: Maybe<Scalars['String']['output']>;
  pageName?: Maybe<Scalars['String']['output']>;
  posts: Array<Post>;
  products: Array<Product>;
  status: Scalars['Boolean']['output'];
  stockTrans: Array<StockTran>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  users: Array<User>;
};

export type CompanyCodeFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CompanyFilter = {
  _id?: InputMaybe<Company_IdFilterComparison>;
  and?: InputMaybe<Array<CompanyFilter>>;
  code?: InputMaybe<CompanyCodeFilterComparison>;
  name?: InputMaybe<CompanyNameFilterComparison>;
  or?: InputMaybe<Array<CompanyFilter>>;
};

export type CompanyNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CompanyOffsetConnection = {
  __typename?: 'CompanyOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Company>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type CompanySort = {
  direction: SortDirection;
  field: CompanySortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum CompanySortFields {
  _id = '_id',
  code = 'code',
  name = 'name'
}

export type Company_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Conversation = {
  __typename?: 'Conversation';
  _id: Scalars['ID']['output'];
  chatId: Scalars['String']['output'];
  chatMessages: Array<ChatMessage>;
  createdAt: Scalars['DateTime']['output'];
  participants: Array<Customer>;
  startDate: Scalars['DateTime']['output'];
  status: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ConversationCreatedAtFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ConversationFilter = {
  _id?: InputMaybe<Conversation_IdFilterComparison>;
  and?: InputMaybe<Array<ConversationFilter>>;
  createdAt?: InputMaybe<ConversationCreatedAtFilterComparison>;
  or?: InputMaybe<Array<ConversationFilter>>;
  startDate?: InputMaybe<ConversationStartDateFilterComparison>;
  title?: InputMaybe<ConversationTitleFilterComparison>;
};

export type ConversationOffsetConnection = {
  __typename?: 'ConversationOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Conversation>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type ConversationSort = {
  direction: SortDirection;
  field: ConversationSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum ConversationSortFields {
  _id = '_id',
  createdAt = 'createdAt',
  startDate = 'startDate',
  title = 'title'
}

export type ConversationStartDateFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ConversationTitleFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type Conversation_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type CreateBrandInput = {
  /** Code */
  code: Scalars['String']['input'];
  /** Description */
  description: Scalars['String']['input'];
  image_url?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreateCategoryInput = {
  /** Code */
  code: Scalars['String']['input'];
  /** Description */
  description: Scalars['String']['input'];
  image_url?: InputMaybe<Scalars['String']['input']>;
  /** Main Category */
  mainCategoryId?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreateChatMessageInput = {
  conversationId: Scalars['String']['input'];
  message: Scalars['String']['input'];
};

export type CreateCommentInput = {
  message: Scalars['String']['input'];
  postId: Scalars['String']['input'];
};

export type CreateCompanyInput = {
  /** Description */
  address: Scalars['String']['input'];
  /** Code */
  code: Scalars['String']['input'];
  /** Name */
  name: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreateConversationInput = {
  chatId: Scalars['String']['input'];
  participantIds: Array<Scalars['String']['input']>;
  startDate: Scalars['DateTime']['input'];
  title: Scalars['String']['input'];
};

export type CreateCustomerInput = {
  /** Address */
  address: Scalars['String']['input'];
  /** Code */
  code: Scalars['String']['input'];
  /** Email */
  email: Scalars['String']['input'];
  /** Name */
  name: Scalars['String']['input'];
  /** Phone Number */
  phoneNumber: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreateLiveVideoInput = {
  /** description */
  description: Scalars['String']['input'];
  /** liveStatus */
  liveStatus: Scalars['String']['input'];
  /** liveVideoId */
  liveVideoId: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreatePageInput = {
  /** Name */
  name: Scalars['String']['input'];
  /** Facebook Page Id */
  pageId: Scalars['String']['input'];
  /** Facebook Page Token */
  pageToken: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreatePostInput = {
  /** description */
  description: Scalars['String']['input'];
  /** liveStatus */
  liveStatus: Scalars['Boolean']['input'];
  /** pageId */
  pageId: Scalars['String']['input'];
  postType: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
  /** description */
  title: Scalars['String']['input'];
};

export type CreateProductInput = {
  balanceQty: Scalars['Float']['input'];
  /** Brand */
  brandId?: InputMaybe<Scalars['String']['input']>;
  /** Category */
  categoryId?: InputMaybe<Scalars['String']['input']>;
  /** Code */
  code: Scalars['String']['input'];
  /** Description */
  description: Scalars['String']['input'];
  image_url?: InputMaybe<Scalars['String']['input']>;
  maxOrderQty: Scalars['Float']['input'];
  minOrderQty: Scalars['Float']['input'];
  /** Name */
  name: Scalars['String']['input'];
  /** Selling Price */
  sellingPrice: Scalars['Float']['input'];
  status: Scalars['Boolean']['input'];
  uom: Uom;
};

export type CreateProductSpecInput = {
  description: Scalars['String']['input'];
  productId: Scalars['String']['input'];
  specType: ProductSpecType;
  specValue: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
};

export type CreateSaleDetailInput = {
  /** Amount */
  amount: Scalars['Float']['input'];
  /** Price */
  price: Scalars['Float']['input'];
  /** Product */
  productId: Scalars['String']['input'];
  /** Quantity */
  qty: Scalars['Float']['input'];
  /** Sale */
  saleId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateStockTranInput = {
  /** Amount */
  amount: Scalars['Float']['input'];
  /** Description */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Price */
  price: Scalars['Float']['input'];
  /** Product */
  productId: Scalars['String']['input'];
  /** Quantity */
  qty: Scalars['Float']['input'];
  /** Transaction Date */
  tranDate: Scalars['DateTime']['input'];
  /** Transaction No */
  tranNo?: InputMaybe<Scalars['String']['input']>;
  /** Transaction Type */
  tranType: Scalars['String']['input'];
};

export type CreateUserInput = {
  /** Company */
  companyCode: Scalars['String']['input'];
  /** Password */
  password: Scalars['String']['input'];
  /** Role */
  role: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
  /** UserName */
  username: Scalars['String']['input'];
};

export type CursorPaging = {
  /** Paginate after opaque cursor */
  after?: InputMaybe<Scalars['ConnectionCursor']['input']>;
  /** Paginate before opaque cursor */
  before?: InputMaybe<Scalars['ConnectionCursor']['input']>;
  /** Paginate first */
  first?: InputMaybe<Scalars['Int']['input']>;
  /** Paginate last */
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type Customer = {
  __typename?: 'Customer';
  _id: Scalars['ID']['output'];
  address?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  conversations: Array<Conversation>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  facebookId: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  sales: Array<Sale>;
  status: Scalars['Boolean']['output'];
  telegramId: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user: User;
};

export type CustomerCodeFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CustomerFilter = {
  _id?: InputMaybe<Customer_IdFilterComparison>;
  and?: InputMaybe<Array<CustomerFilter>>;
  code?: InputMaybe<CustomerCodeFilterComparison>;
  companyId?: InputMaybe<StringFieldComparison>;
  name?: InputMaybe<CustomerNameFilterComparison>;
  or?: InputMaybe<Array<CustomerFilter>>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type CustomerNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type CustomerOffsetConnection = {
  __typename?: 'CustomerOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Customer>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type CustomerSort = {
  direction: SortDirection;
  field: CustomerSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum CustomerSortFields {
  _id = '_id',
  code = 'code',
  companyId = 'companyId',
  name = 'name',
  status = 'status'
}

export type Customer_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type DateFieldComparison = {
  between?: InputMaybe<DateFieldComparisonBetween>;
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  is?: InputMaybe<Scalars['Boolean']['input']>;
  isNot?: InputMaybe<Scalars['Boolean']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  notBetween?: InputMaybe<DateFieldComparisonBetween>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type DateFieldComparisonBetween = {
  lower: Scalars['DateTime']['input'];
  upper: Scalars['DateTime']['input'];
};

/** Delivery Status */
export enum DeliveryStatus {
  Delivered = 'Delivered',
  Processing = 'Processing',
  Returned = 'Returned',
  Shipped = 'Shipped'
}

export type ECommerceSaleInput = {
  /** Customer */
  customerId?: InputMaybe<Scalars['String']['input']>;
  deliveryStatus: DeliveryStatus;
  details?: InputMaybe<Array<CreateSaleDetailInput>>;
  /** Discount */
  discount?: InputMaybe<Scalars['Float']['input']>;
  /** Net Amount */
  netAmount?: InputMaybe<Scalars['Float']['input']>;
  /** Payment Method */
  paymentMethod?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<PaymentStatus>;
  /** Sale Date */
  saleDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Sales Status */
  saleStatus?: InputMaybe<Scalars['String']['input']>;
  shippingAddress?: InputMaybe<ShippingAddressInput>;
  /** Shipping Price */
  shippingPrice?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<SaleStatus>;
  /** Total Amount */
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  /** User */
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type IUserToken = {
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
};

export type LiveProductInput = {
  balanceQty: Scalars['Float']['input'];
  price: Scalars['Float']['input'];
  productId: Scalars['String']['input'];
};

export type LiveSubscriptionDto = {
  callbackUrl: Scalars['String']['input'];
  liveVideoId: Scalars['String']['input'];
  pageId: Scalars['String']['input'];
};

export type LiveVideo = {
  __typename?: 'LiveVideo';
  _id: Scalars['ID']['output'];
  comments: Array<Comment>;
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  endTime: Scalars['DateTime']['output'];
  liveDate: Scalars['DateTime']['output'];
  liveProducts: Array<LiveProduct>;
  liveVideoId: Scalars['String']['output'];
  pageId: Scalars['String']['output'];
  startTime: Scalars['DateTime']['output'];
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type LiveVideoDescriptionFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type LiveVideoEndTimeFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LiveVideoFilter = {
  _id?: InputMaybe<LiveVideo_IdFilterComparison>;
  and?: InputMaybe<Array<LiveVideoFilter>>;
  companyId?: InputMaybe<StringFieldComparison>;
  description?: InputMaybe<LiveVideoDescriptionFilterComparison>;
  endTime?: InputMaybe<LiveVideoEndTimeFilterComparison>;
  liveDate?: InputMaybe<LiveVideoLiveDateFilterComparison>;
  liveVideoId?: InputMaybe<LiveVideoLiveVideoIdFilterComparison>;
  or?: InputMaybe<Array<LiveVideoFilter>>;
  pageId?: InputMaybe<LiveVideoPageIdFilterComparison>;
  startTime?: InputMaybe<LiveVideoStartTimeFilterComparison>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type LiveVideoLiveDateFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LiveVideoLiveVideoIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type LiveVideoOffsetConnection = {
  __typename?: 'LiveVideoOffsetConnection';
  /** Array of nodes. */
  nodes: Array<LiveVideo>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type LiveVideoPageIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type LiveVideoSort = {
  direction: SortDirection;
  field: LiveVideoSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum LiveVideoSortFields {
  _id = '_id',
  companyId = 'companyId',
  description = 'description',
  endTime = 'endTime',
  liveDate = 'liveDate',
  liveVideoId = 'liveVideoId',
  pageId = 'pageId',
  startTime = 'startTime',
  status = 'status'
}

export type LiveVideoStartTimeFilterComparison = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LiveVideo_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type LoginInputDto = {
  company: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  changeDeliveryStatus: Sale;
  createBrand: Brand;
  createCategory: Category;
  createChatMessage: ChatMessage;
  createComment: Comment;
  createCompany: Company;
  createConversation: Conversation;
  createCustomer: Customer;
  createECommerceSale: Sale;
  createLiveVideo: LiveVideo;
  createPOSSale: Sale;
  createPage: Page;
  createPost: Post;
  createProduct: Product;
  createProductSpec: ProductSpec;
  createStockTran: StockTran;
  createUser: User;
  deleteBrand: Brand;
  deleteCategory: Category;
  deleteCompany: Company;
  deleteConversation: Conversation;
  deleteCustomer: Customer;
  deletePage: Page;
  deleteProduct: Product;
  deleteSale: Sale;
  deleteStockTran: StockTran;
  deleteUser: User;
  fetchLiveVideoComments: Scalars['Boolean']['output'];
  login: UserTokenWithData;
  productImageUpload: Product;
  publishPost: Post;
  stopfetchLiveVideoComments: Scalars['Boolean']['output'];
  subscribeLiveVideo: Scalars['Boolean']['output'];
  subscribeLiveVideoComment: Scalars['Boolean']['output'];
  subscribeLiveVideoComments: Scalars['Boolean']['output'];
  subscribePageComment: Scalars['Boolean']['output'];
  subscribePageLiveVideos: Scalars['Boolean']['output'];
  unsubscribeLiveVideoComment: Scalars['Boolean']['output'];
  unsubscribePageComment: Scalars['Boolean']['output'];
  updateBrand: Brand;
  updateCategory: Category;
  updateCompany: Company;
  updateCustomer: Customer;
  updateLiveVideo: LiveVideo;
  updatePage: Page;
  updatePost: Post;
  updateProduct: Product;
  updateSale: Sale;
  updateStockTran: StockTran;
  updateUser: User;
  uploadPhoto: UploadResponse;
  userRefreshToken: UserTokenWithData;
};


export type MutationChangeDeliveryStatusArgs = {
  id: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


export type MutationCreateBrandArgs = {
  createBrandInput: CreateBrandInput;
};


export type MutationCreateCategoryArgs = {
  createCategoryInput: CreateCategoryInput;
};


export type MutationCreateChatMessageArgs = {
  createChatMessageInput: CreateChatMessageInput;
};


export type MutationCreateCommentArgs = {
  createCommentInput: CreateCommentInput;
};


export type MutationCreateCompanyArgs = {
  createCompanyInput: CreateCompanyInput;
};


export type MutationCreateConversationArgs = {
  createConversationInput: CreateConversationInput;
};


export type MutationCreateCustomerArgs = {
  createCustomerInput: CreateCustomerInput;
};


export type MutationCreateECommerceSaleArgs = {
  createSaleInput: ECommerceSaleInput;
};


export type MutationCreateLiveVideoArgs = {
  createLiveVideoInput: CreateLiveVideoInput;
};


export type MutationCreatePosSaleArgs = {
  createPOSSaleInput: PosSaleInput;
};


export type MutationCreatePageArgs = {
  createPageInput: CreatePageInput;
};


export type MutationCreatePostArgs = {
  createPostInput: CreatePostInput;
  file?: InputMaybe<Scalars['Upload']['input']>;
};


export type MutationCreateProductArgs = {
  createProductInput: CreateProductInput;
};


export type MutationCreateProductSpecArgs = {
  createProductInput: CreateProductSpecInput;
};


export type MutationCreateStockTranArgs = {
  createStockTranInput: CreateStockTranInput;
};


export type MutationCreateUserArgs = {
  createUserInput: CreateUserInput;
};


export type MutationDeleteBrandArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteCategoryArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteCompanyArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteConversationArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteCustomerArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeletePageArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteSaleArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteStockTranArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteUserArgs = {
  id: Scalars['String']['input'];
};


export type MutationFetchLiveVideoCommentsArgs = {
  liveVideoComment: LiveSubscriptionDto;
};


export type MutationLoginArgs = {
  input: LoginInputDto;
};


export type MutationProductImageUploadArgs = {
  file: Scalars['Upload']['input'];
  id: Scalars['String']['input'];
};


export type MutationPublishPostArgs = {
  id: Scalars['String']['input'];
};


export type MutationSubscribeLiveVideoArgs = {
  liveSubscription: LiveSubscriptionDto;
};


export type MutationSubscribeLiveVideoCommentArgs = {
  liveSubscription: LiveSubscriptionDto;
};


export type MutationSubscribeLiveVideoCommentsArgs = {
  liveSubscription: LiveSubscriptionDto;
};


export type MutationSubscribePageCommentArgs = {
  livePageComment: SubscriptionDto;
};


export type MutationSubscribePageLiveVideosArgs = {
  livePageComment: SubscriptionDto;
};


export type MutationUnsubscribeLiveVideoCommentArgs = {
  liveSubscription: LiveSubscriptionDto;
};


export type MutationUnsubscribePageCommentArgs = {
  livePageComment: SubscriptionDto;
};


export type MutationUpdateBrandArgs = {
  id: Scalars['String']['input'];
  updateBrandInput: UpdateBrandInput;
};


export type MutationUpdateCategoryArgs = {
  id: Scalars['String']['input'];
  updateCategoryInput: UpdateCategoryInput;
};


export type MutationUpdateCompanyArgs = {
  id: Scalars['String']['input'];
  updateCompanyInput: UpdateCompanyInput;
};


export type MutationUpdateCustomerArgs = {
  id: Scalars['String']['input'];
  updateCustomerInput: UpdateCustomerInput;
};


export type MutationUpdateLiveVideoArgs = {
  id: Scalars['String']['input'];
  updateLiveVideoInput: UpdateLiveVideoInput;
};


export type MutationUpdatePageArgs = {
  id: Scalars['String']['input'];
  updatePageInput: UpdatePageInput;
};


export type MutationUpdatePostArgs = {
  file?: InputMaybe<Scalars['Upload']['input']>;
  id: Scalars['String']['input'];
  updatePostInput: UpdatePostInput;
};


export type MutationUpdateProductArgs = {
  id: Scalars['String']['input'];
  updateProductInput: CreateProductInput;
};


export type MutationUpdateSaleArgs = {
  id: Scalars['String']['input'];
  updateSaleInput: UpdateSaleInput;
};


export type MutationUpdateStockTranArgs = {
  id: Scalars['String']['input'];
  updateStockTranInput: UpdateStockTranInput;
};


export type MutationUpdateUserArgs = {
  id: Scalars['String']['input'];
  updateUserInput: UpdateUserInput;
};


export type MutationUploadPhotoArgs = {
  file: Scalars['Upload']['input'];
  pageId: Scalars['String']['input'];
};


export type MutationUserRefreshTokenArgs = {
  accessToken: Scalars['String']['input'];
  refreshToken: Scalars['String']['input'];
};

export type NumberFieldComparison = {
  between?: InputMaybe<NumberFieldComparisonBetween>;
  eq?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  is?: InputMaybe<Scalars['Boolean']['input']>;
  isNot?: InputMaybe<Scalars['Boolean']['input']>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  neq?: InputMaybe<Scalars['Float']['input']>;
  notBetween?: InputMaybe<NumberFieldComparisonBetween>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type NumberFieldComparisonBetween = {
  lower: Scalars['Float']['input'];
  upper: Scalars['Float']['input'];
};

export type OffsetPageInfo = {
  __typename?: 'OffsetPageInfo';
  /** true if paging forward and there are more records. */
  hasNextPage?: Maybe<Scalars['Boolean']['output']>;
  /** true if paging backwards and there are more records. */
  hasPreviousPage?: Maybe<Scalars['Boolean']['output']>;
};

export type OffsetPaging = {
  /** Limit the number of records returned */
  limit?: InputMaybe<Scalars['Int']['input']>;
  /** Offset to start returning records from */
  offset?: InputMaybe<Scalars['Int']['input']>;
};

/** order Status for Order */
export enum OrderStatus {
  COMPLETED = 'COMPLETED',
  CONFIRMED = 'CONFIRMED',
  PENDING = 'PENDING'
}

export type PosSaleInput = {
  /** Customer */
  customerId?: InputMaybe<Scalars['String']['input']>;
  details?: InputMaybe<Array<CreateSaleDetailInput>>;
  /** Discount */
  discount?: InputMaybe<Scalars['Float']['input']>;
  /** Invoice No */
  invoiceNo: Scalars['String']['input'];
  /** Net Amount */
  netAmount?: InputMaybe<Scalars['Float']['input']>;
  /** Payment Method */
  paymentMethod?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<PaymentStatus>;
  /** Sale Date */
  saleDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Sales Status */
  saleStatus?: InputMaybe<Scalars['String']['input']>;
  /** Shipping Price */
  shippingPrice?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<SaleStatus>;
  /** Total Amount */
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  /** User */
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type Page = {
  __typename?: 'Page';
  _id: Scalars['ID']['output'];
  chatMessages: Array<ChatMessage>;
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  name: Scalars['String']['output'];
  pageId: Scalars['String']['output'];
  pageToken: Scalars['String']['output'];
  status: Scalars['Boolean']['output'];
  telegramId: Scalars['String']['output'];
  telegramToken: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type PageFilter = {
  _id?: InputMaybe<Page_IdFilterComparison>;
  and?: InputMaybe<Array<PageFilter>>;
  companyId?: InputMaybe<StringFieldComparison>;
  name?: InputMaybe<PageNameFilterComparison>;
  or?: InputMaybe<Array<PageFilter>>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  /** The cursor of the last returned record. */
  endCursor?: Maybe<Scalars['ConnectionCursor']['output']>;
  /** true if paging forward and there are more records. */
  hasNextPage?: Maybe<Scalars['Boolean']['output']>;
  /** true if paging backwards and there are more records. */
  hasPreviousPage?: Maybe<Scalars['Boolean']['output']>;
  /** The cursor of the first returned record. */
  startCursor?: Maybe<Scalars['ConnectionCursor']['output']>;
};

export type PageNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type PageOffsetConnection = {
  __typename?: 'PageOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Page>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type PageSort = {
  direction: SortDirection;
  field: PageSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum PageSortFields {
  _id = '_id',
  companyId = 'companyId',
  name = 'name',
  status = 'status'
}

export type Page_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type PaginatedChatMessages = {
  __typename?: 'PaginatedChatMessages';
  items: Array<ChatMessage>;
  total: Scalars['Int']['output'];
};

/** Payment Method */
export enum PaymentMethod {
  BankTransfer = 'BankTransfer',
  CashOnDelivery = 'CashOnDelivery',
  KBZPay = 'KBZPay'
}

/** Payment Status */
export enum PaymentStatus {
  Awaiting = 'Awaiting',
  Failed = 'Failed',
  Paid = 'Paid'
}

/** Payment type for transactions */
export enum PaymentType {
  CASHONDELIVERY = 'CASHONDELIVERY',
  DEPOSITPAYMENT = 'DEPOSITPAYMENT',
  FULLPAYMENT = 'FULLPAYMENT'
}

export type Post = {
  __typename?: 'Post';
  _id: Scalars['ID']['output'];
  comments: Array<Comment>;
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  liveStatus: Scalars['Boolean']['output'];
  pageId: Scalars['String']['output'];
  photoId: Scalars['String']['output'];
  postId: Scalars['String']['output'];
  postOrders: Array<PostProductOrder>;
  postPhoto: Scalars['String']['output'];
  postProducts: Array<PostProduct>;
  postStatus: Scalars['String']['output'];
  postType: Scalars['String']['output'];
  status: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type PostDescriptionFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type PostFilter = {
  _id?: InputMaybe<Post_IdFilterComparison>;
  and?: InputMaybe<Array<PostFilter>>;
  companyId?: InputMaybe<StringFieldComparison>;
  description?: InputMaybe<PostDescriptionFilterComparison>;
  or?: InputMaybe<Array<PostFilter>>;
  pageId?: InputMaybe<PostPageIdFilterComparison>;
  postId?: InputMaybe<PostPostIdFilterComparison>;
  postStatus?: InputMaybe<PostPostStatusFilterComparison>;
  postType?: InputMaybe<PostPostTypeFilterComparison>;
  status?: InputMaybe<BooleanFieldComparison>;
  title?: InputMaybe<PostTitleFilterComparison>;
};

export type PostOffsetConnection = {
  __typename?: 'PostOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Post>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type PostPageIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type PostPostIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type PostPostStatusFilterComparison = {
  in?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type PostPostTypeFilterComparison = {
  in?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type PostProductInput = {
  balanceQty: Scalars['Float']['input'];
  code: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  limitOrder: Scalars['Boolean']['input'];
  maxOrderQty: Scalars['Float']['input'];
  minOrderQty: Scalars['Float']['input'];
  name: Scalars['String']['input'];
  paymentType: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  status: Scalars['Boolean']['input'];
};

export type PostSort = {
  direction: SortDirection;
  field: PostSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum PostSortFields {
  _id = '_id',
  companyId = 'companyId',
  description = 'description',
  pageId = 'pageId',
  postId = 'postId',
  postStatus = 'postStatus',
  postType = 'postType',
  status = 'status',
  title = 'title'
}

export type PostTitleFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type Post_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Product = {
  __typename?: 'Product';
  _id: Scalars['ID']['output'];
  balanceQty: Scalars['Float']['output'];
  brand?: Maybe<Brand>;
  brandId: Scalars['String']['output'];
  category?: Maybe<Category>;
  categoryId: Scalars['String']['output'];
  code: Scalars['String']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  image_url?: Maybe<Scalars['String']['output']>;
  maxOrderQty: Scalars['Float']['output'];
  minOrderQty: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  onHoldQty: Scalars['Float']['output'];
  orderedQty: Scalars['Float']['output'];
  productPrice: Scalars['Int']['output'];
  productSpecs: Array<ProductSpec>;
  productValue: Scalars['Float']['output'];
  saleDetails: Array<SaleDetail>;
  sellingPrice: Scalars['Float']['output'];
  status: Scalars['Boolean']['output'];
  stockTrans: Array<StockTran>;
  uom: Uom;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ProductBrandIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  like?: InputMaybe<Scalars['String']['input']>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type ProductCategoryIdFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  like?: InputMaybe<Scalars['String']['input']>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type ProductCodeFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type ProductFilter = {
  _id?: InputMaybe<Product_IdFilterComparison>;
  and?: InputMaybe<Array<ProductFilter>>;
  brandId?: InputMaybe<ProductBrandIdFilterComparison>;
  categoryId?: InputMaybe<ProductCategoryIdFilterComparison>;
  code?: InputMaybe<ProductCodeFilterComparison>;
  companyId?: InputMaybe<StringFieldComparison>;
  name?: InputMaybe<ProductNameFilterComparison>;
  or?: InputMaybe<Array<ProductFilter>>;
  sellingPrice?: InputMaybe<NumberFieldComparison>;
  status?: InputMaybe<BooleanFieldComparison>;
};

export type ProductNameFilterComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type ProductOffsetConnection = {
  __typename?: 'ProductOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Product>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type ProductSort = {
  direction: SortDirection;
  field: ProductSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum ProductSortFields {
  _id = '_id',
  brandId = 'brandId',
  categoryId = 'categoryId',
  code = 'code',
  companyId = 'companyId',
  name = 'name',
  sellingPrice = 'sellingPrice',
  status = 'status'
}

export type ProductSpec = {
  __typename?: 'ProductSpec';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  product: Product;
  productId: Scalars['String']['output'];
  specType: ProductSpecType;
  specValue: Scalars['String']['output'];
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

/** ProductSpecType */
export enum ProductSpecType {
  PAGE = 'PAGE'
}

export type Product_IdFilterComparison = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Profile = {
  __typename?: 'Profile';
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  image_url?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

export type ProfileInput = {
  pageId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  getAllBrands: BrandOffsetConnection;
  getAllCategories: CategoryOffsetConnection;
  getAllChatMessages: ChatMessageOffsetConnection;
  getAllChatMessagesByConversationId: PaginatedChatMessages;
  getAllComments: CommentOffsetConnection;
  getAllCommentsByPostId: CommentOffsetConnection;
  getAllCompanies: CompanyOffsetConnection;
  getAllConversations: ConversationOffsetConnection;
  getAllCustomers: CustomerOffsetConnection;
  getAllLiveVideos: LiveVideoOffsetConnection;
  getAllPages: PageOffsetConnection;
  getAllPostProductOrderByPostId: Array<PostProductOrder>;
  getAllPosts: PostOffsetConnection;
  getAllProducts: ProductOffsetConnection;
  getAllSales: SaleOffsetConnection;
  getAllStockTrans: StockTranOffsetConnection;
  getAllUsers: UserConnection;
  getBrand: Brand;
  getCategory: Category;
  getChatMessage: ChatMessage;
  getComment: Comment;
  getCompany: Company;
  getConversation: Conversation;
  getConversations: Array<Conversation>;
  getCustomer: Customer;
  getLiveVideo: LiveVideo;
  getPage: Page;
  getParentCategoryPath: Array<CategoryPath>;
  getPost: Post;
  getProduct: Product;
  getSale: Sale;
  getStockTran: StockTran;
  getUser: User;
  getUserProfile: Profile;
  me: User;
  searchProduct: Product;
};


export type QueryGetAllBrandsArgs = {
  filter?: BrandFilter;
  paging?: OffsetPaging;
  sorting?: Array<BrandSort>;
};


export type QueryGetAllCategoriesArgs = {
  filter?: CategoryFilter;
  paging?: OffsetPaging;
  sorting?: Array<CategorySort>;
};


export type QueryGetAllChatMessagesArgs = {
  filter?: ChatMessageFilter;
  paging?: OffsetPaging;
  sorting?: Array<ChatMessageSort>;
};


export type QueryGetAllChatMessagesByConversationIdArgs = {
  conversationId: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetAllCommentsArgs = {
  filter?: CommentFilter;
  paging?: OffsetPaging;
  sorting?: Array<CommentSort>;
};


export type QueryGetAllCommentsByPostIdArgs = {
  id: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetAllCompaniesArgs = {
  filter?: CompanyFilter;
  paging?: OffsetPaging;
  sorting?: Array<CompanySort>;
};


export type QueryGetAllConversationsArgs = {
  filter?: ConversationFilter;
  paging?: OffsetPaging;
  sorting?: Array<ConversationSort>;
};


export type QueryGetAllCustomersArgs = {
  filter?: CustomerFilter;
  paging?: OffsetPaging;
  sorting?: Array<CustomerSort>;
};


export type QueryGetAllLiveVideosArgs = {
  filter?: LiveVideoFilter;
  paging?: OffsetPaging;
  sorting?: Array<LiveVideoSort>;
};


export type QueryGetAllPagesArgs = {
  filter?: PageFilter;
  paging?: OffsetPaging;
  sorting?: Array<PageSort>;
};


export type QueryGetAllPostProductOrderByPostIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetAllPostsArgs = {
  filter?: PostFilter;
  paging?: OffsetPaging;
  sorting?: Array<PostSort>;
};


export type QueryGetAllProductsArgs = {
  filter?: ProductFilter;
  paging?: OffsetPaging;
  sorting?: Array<ProductSort>;
};


export type QueryGetAllSalesArgs = {
  filter?: SaleFilter;
  paging?: OffsetPaging;
  sorting?: Array<SaleSort>;
};


export type QueryGetAllStockTransArgs = {
  filter?: StockTranFilter;
  paging?: OffsetPaging;
  sorting?: Array<StockTranSort>;
};


export type QueryGetAllUsersArgs = {
  filter?: UserFilter;
  paging?: CursorPaging;
  sorting?: Array<UserSort>;
};


export type QueryGetBrandArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetCategoryArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetChatMessageArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetCommentArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetCompanyArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetConversationArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetCustomerArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetLiveVideoArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetPageArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetParentCategoryPathArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetPostArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetProductArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetSaleArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetStockTranArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetUserArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetUserProfileArgs = {
  profile: ProfileInput;
};


export type QuerySearchProductArgs = {
  code: Scalars['String']['input'];
};

export type Sale = {
  __typename?: 'Sale';
  _id: Scalars['ID']['output'];
  channel: SaleChannel;
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  customer: Customer;
  customerId: Scalars['String']['output'];
  deliveryStatus: DeliveryStatus;
  details: Array<SaleDetail>;
  discount: Scalars['Float']['output'];
  invoiceNo: Scalars['String']['output'];
  netAmount: Scalars['Float']['output'];
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  saleDate: Scalars['DateTime']['output'];
  shippingAddress: ShippingAddress;
  shippingPrice: Scalars['Float']['output'];
  status: SaleStatus;
  totalAmount: Scalars['Float']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user: User;
  userId: Scalars['String']['output'];
};

/** Sale Channel */
export enum SaleChannel {
  LiveSale = 'LiveSale',
  Online = 'Online',
  POS = 'POS'
}

export type SaleDetail = {
  __typename?: 'SaleDetail';
  _id: Scalars['ID']['output'];
  amount: Scalars['Float']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  price: Scalars['Float']['output'];
  product: Product;
  productId: Scalars['String']['output'];
  qty: Scalars['Float']['output'];
  sale: Sale;
  saleDetailStocks: Array<SaleDetailStock>;
  saleId: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type SaleDetailStock = {
  __typename?: 'SaleDetailStock';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  qty: Scalars['Float']['output'];
  sale: SaleDetail;
  saleId: Scalars['String']['output'];
  stockIn: StockIn;
  stockInId: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type SaleFilter = {
  and?: InputMaybe<Array<SaleFilter>>;
  or?: InputMaybe<Array<SaleFilter>>;
  saleDate?: InputMaybe<DateFieldComparison>;
};

export type SaleOffsetConnection = {
  __typename?: 'SaleOffsetConnection';
  /** Array of nodes. */
  nodes: Array<Sale>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type SaleSort = {
  direction: SortDirection;
  field: SaleSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum SaleSortFields {
  saleDate = 'saleDate'
}

/** Sale Status */
export enum SaleStatus {
  Cancelled = 'Cancelled',
  Completed = 'Completed',
  Pending = 'Pending'
}

export type ShippingAddress = {
  __typename?: 'ShippingAddress';
  _id: Scalars['ID']['output'];
  address: Scalars['String']['output'];
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  fullName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  postalCode: Scalars['String']['output'];
  sale: Sale;
  saleId: Scalars['String']['output'];
  township: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ShippingAddressInput = {
  address: Scalars['String']['input'];
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  email?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  postalCode: Scalars['String']['input'];
  township: Scalars['String']['input'];
};

/** Sort Directions */
export enum SortDirection {
  ASC = 'ASC',
  DESC = 'DESC'
}

/** Sort Nulls Options */
export enum SortNulls {
  NULLS_FIRST = 'NULLS_FIRST',
  NULLS_LAST = 'NULLS_LAST'
}

export type StockIn = {
  __typename?: 'StockIn';
  _id: Scalars['ID']['output'];
  batchDate: Scalars['DateTime']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  product: Product;
  productId: Scalars['String']['output'];
  qty: Scalars['Float']['output'];
  remainingQty: Scalars['Float']['output'];
  saleDetailStocks: Array<SaleDetailStock>;
  unitCost: Scalars['Float']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type StockTran = {
  __typename?: 'StockTran';
  _id: Scalars['ID']['output'];
  amount: Scalars['Float']['output'];
  company: Company;
  companyId: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  product: Product;
  productId: Scalars['String']['output'];
  qty: Scalars['Float']['output'];
  tranDate: Scalars['DateTime']['output'];
  tranNo: Scalars['String']['output'];
  tranType: TranType;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user: User;
  userId: Scalars['String']['output'];
};

export type StockTranFilter = {
  and?: InputMaybe<Array<StockTranFilter>>;
  or?: InputMaybe<Array<StockTranFilter>>;
  tranDate?: InputMaybe<DateFieldComparison>;
};

export type StockTranOffsetConnection = {
  __typename?: 'StockTranOffsetConnection';
  /** Array of nodes. */
  nodes: Array<StockTran>;
  /** Paging information */
  pageInfo: OffsetPageInfo;
};

export type StockTranSort = {
  direction: SortDirection;
  field: StockTranSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum StockTranSortFields {
  tranDate = 'tranDate'
}

export type StringFieldComparison = {
  eq?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  iLike?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  is?: InputMaybe<Scalars['Boolean']['input']>;
  isNot?: InputMaybe<Scalars['Boolean']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  neq?: InputMaybe<Scalars['String']['input']>;
  notILike?: InputMaybe<Scalars['String']['input']>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  notLike?: InputMaybe<Scalars['String']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  newChatMessage: ChatMessage;
  newComment: Comment;
  newPostProductOrder: PostProductOrder;
};


export type SubscriptionNewChatMessageArgs = {
  conversationId: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type SubscriptionNewCommentArgs = {
  id: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type SubscriptionNewPostProductOrderArgs = {
  id: Scalars['String']['input'];
};

export type SubscriptionDto = {
  callbackUrl: Scalars['String']['input'];
  pageId: Scalars['String']['input'];
};

/** Transaction Type */
export enum TranType {
  StockIn = 'StockIn',
  StockOut = 'StockOut'
}

/** Unit Of Measurement */
export enum Uom {
  BOX = 'BOX',
  PC = 'PC'
}

export type UpdateBrandInput = {
  /** Code */
  code?: InputMaybe<Scalars['String']['input']>;
  /** Description */
  description?: InputMaybe<Scalars['String']['input']>;
  image_url?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdateCategoryInput = {
  /** Code */
  code?: InputMaybe<Scalars['String']['input']>;
  /** Description */
  description?: InputMaybe<Scalars['String']['input']>;
  image_url?: InputMaybe<Scalars['String']['input']>;
  /** Main Category */
  mainCategoryId?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdateCompanyInput = {
  /** Description */
  address?: InputMaybe<Scalars['String']['input']>;
  /** Code */
  code?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdateCustomerInput = {
  /** Address */
  address?: InputMaybe<Scalars['String']['input']>;
  /** Code */
  code?: InputMaybe<Scalars['String']['input']>;
  /** Email */
  email?: InputMaybe<Scalars['String']['input']>;
  /** Name */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Phone Number */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdateLiveVideoInput = {
  /** description */
  description?: InputMaybe<Scalars['String']['input']>;
  /** liveStatus */
  liveStatus?: InputMaybe<Scalars['String']['input']>;
  /** liveVideoId */
  liveVideoId: Scalars['String']['input'];
  postProducts: Array<LiveProductInput>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdatePageInput = {
  /** Name */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Facebook Page Id */
  pageId?: InputMaybe<Scalars['String']['input']>;
  /** Facebook Page Token */
  pageToken?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
};

export type UpdatePostInput = {
  /** description */
  description?: InputMaybe<Scalars['String']['input']>;
  /** liveStatus */
  liveStatus?: InputMaybe<Scalars['Boolean']['input']>;
  /** pageId */
  pageId?: InputMaybe<Scalars['String']['input']>;
  /** postId */
  postId: Scalars['String']['input'];
  postProducts: Array<PostProductInput>;
  postType?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Boolean']['input']>;
  /** description */
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSaleInput = {
  /** Customer */
  customerId?: InputMaybe<Scalars['String']['input']>;
  details?: InputMaybe<Array<CreateSaleDetailInput>>;
  /** Discount */
  discount?: InputMaybe<Scalars['Float']['input']>;
  /** Net Amount */
  netAmount?: InputMaybe<Scalars['Float']['input']>;
  /** Payment Method */
  paymentMethod?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<PaymentStatus>;
  /** Sale Date */
  saleDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Sales Status */
  saleStatus?: InputMaybe<Scalars['String']['input']>;
  /** Shipping Price */
  shippingPrice?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<SaleStatus>;
  /** Total Amount */
  totalAmount?: InputMaybe<Scalars['Float']['input']>;
  /** User */
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStockTranInput = {
  /** Amount */
  amount?: InputMaybe<Scalars['Float']['input']>;
  /** Description */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Price */
  price?: InputMaybe<Scalars['Float']['input']>;
  /** Product */
  productId?: InputMaybe<Scalars['String']['input']>;
  /** Quantity */
  qty?: InputMaybe<Scalars['Float']['input']>;
  /** Transaction Date */
  tranDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Transaction No */
  tranNo?: InputMaybe<Scalars['String']['input']>;
  /** Transaction Type */
  tranType?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  /** Company */
  companyCode: Scalars['String']['input'];
  /** Password */
  password: Scalars['String']['input'];
  /** Role */
  role: Scalars['String']['input'];
  status: Scalars['Boolean']['input'];
  /** UserName */
  username: Scalars['String']['input'];
};

export type UploadResponse = {
  __typename?: 'UploadResponse';
  facebookPostId: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type User = {
  __typename?: 'User';
  _id: Scalars['ID']['output'];
  company: Company;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  oauthId: Scalars['String']['output'];
  role: AdminUserRole;
  sales: Array<Sale>;
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username: Scalars['String']['output'];
};

export type UserConnection = {
  __typename?: 'UserConnection';
  /** Array of edges. */
  edges: Array<UserEdge>;
  /** Paging information */
  pageInfo: PageInfo;
};

export type UserEdge = {
  __typename?: 'UserEdge';
  /** Cursor for this node. */
  cursor: Scalars['ConnectionCursor']['output'];
  /** The node containing the User */
  node: User;
};

export type UserFilter = {
  and?: InputMaybe<Array<UserFilter>>;
  or?: InputMaybe<Array<UserFilter>>;
  username?: InputMaybe<StringFieldComparison>;
};

export type UserSort = {
  direction: SortDirection;
  field: UserSortFields;
  nulls?: InputMaybe<SortNulls>;
};

export enum UserSortFields {
  username = 'username'
}

export type UserTokenWithData = IUserToken & {
  __typename?: 'UserTokenWithData';
  accessToken: Scalars['String']['output'];
  adminUser: AdminUser;
  customerId: Scalars['String']['output'];
  pageId?: Maybe<Scalars['String']['output']>;
  refreshToken: Scalars['String']['output'];
};

export type LiveProduct = {
  __typename?: 'liveProduct';
  _id: Scalars['ID']['output'];
  balanceQty: Scalars['Float']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  liveVideo: LiveVideo;
  liveVideoId: Scalars['String']['output'];
  orderedQty: Scalars['Float']['output'];
  price: Scalars['Float']['output'];
  product: Product;
  productId: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type PostProduct = {
  __typename?: 'postProduct';
  _id: Scalars['ID']['output'];
  balanceQty: Scalars['Float']['output'];
  code: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  limitOrder: Scalars['Boolean']['output'];
  maxOrderQty: Scalars['Float']['output'];
  minOrderQty: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  orderedQty: Scalars['Float']['output'];
  paymentType: PaymentType;
  post: Post;
  postId: Scalars['String']['output'];
  postProductOrders: Array<PostProductOrder>;
  price: Scalars['Float']['output'];
  status: Scalars['Boolean']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type PostProductOrder = {
  __typename?: 'postProductOrder';
  _id: Scalars['ID']['output'];
  amount: Scalars['Float']['output'];
  code: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  facebookId: Scalars['String']['output'];
  facebookName: Scalars['String']['output'];
  name: Scalars['String']['output'];
  orderNo: Scalars['String']['output'];
  orderQty: Scalars['Float']['output'];
  orderStatus: OrderStatus;
  paymentImageUrl: Scalars['String']['output'];
  post: Post;
  postId: Scalars['String']['output'];
  postProduct: PostProduct;
  postProductId: Scalars['String']['output'];
  shippingAddress: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type GetAllBrandsQueryVariables = Exact<{
  filter?: InputMaybe<BrandFilter>;
  paging: OffsetPaging;
}>;


export type GetAllBrandsQuery = { __typename?: 'Query', getAllBrands: { __typename?: 'BrandOffsetConnection', pageInfo: { __typename?: 'OffsetPageInfo', hasNextPage?: boolean | null, hasPreviousPage?: boolean | null }, nodes: Array<{ __typename?: 'Brand', _id: string, code: string, name: string, description: string, image_url?: string | null, status: boolean }> } };

export type LoginMutationVariables = Exact<{
  data: LoginInputDto;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: { __typename?: 'UserTokenWithData', accessToken: string, refreshToken: string, adminUser: { __typename?: 'AdminUser', _id: string, username: string, companyId: string, role: string } } };

export type GetAllCategoriesQueryVariables = Exact<{
  filter?: InputMaybe<CategoryFilter>;
  paging: OffsetPaging;
}>;


export type GetAllCategoriesQuery = { __typename?: 'Query', getAllCategories: { __typename?: 'CategoryOffsetConnection', nodes: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string }> }> }> }> } };

export type GetCategoryQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetCategoryQuery = { __typename?: 'Query', getCategory: { __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string, subCategories: Array<{ __typename?: 'Category', _id: string, code: string, name: string, image_url?: string | null, description: string }> }> }> } };

export type GetParentCategoryPathQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetParentCategoryPathQuery = { __typename?: 'Query', getParentCategoryPath: Array<{ __typename?: 'CategoryPath', _id: string, name: string }> };

export type GetAllProductsQueryVariables = Exact<{
  filter?: InputMaybe<ProductFilter>;
  paging: OffsetPaging;
}>;


export type GetAllProductsQuery = { __typename?: 'Query', getAllProducts: { __typename?: 'ProductOffsetConnection', nodes: Array<{ __typename?: 'Product', _id: string, name: string, description: string, uom: Uom, image_url?: string | null, balanceQty: number, sellingPrice: number, category?: { __typename?: 'Category', _id: string, name: string } | null, brand?: { __typename?: 'Brand', _id: string, name: string } | null }> } };

export type GetProductQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetProductQuery = { __typename?: 'Query', getProduct: { __typename?: 'Product', _id: string, name: string, description: string, uom: Uom, image_url?: string | null, sellingPrice: number, balanceQty: number, category?: { __typename?: 'Category', _id: string, name: string } | null, brand?: { __typename?: 'Brand', _id: string, name: string } | null } };

export type GetAllSalesQueryVariables = Exact<{
  paging: OffsetPaging;
  filter: SaleFilter;
  sorting: Array<SaleSort> | SaleSort;
}>;


export type GetAllSalesQuery = { __typename?: 'Query', getAllSales: { __typename?: 'SaleOffsetConnection', nodes: Array<{ __typename?: 'Sale', _id: string, saleDate: string, customerId: string, totalAmount: number, discount: number, netAmount: number, status: SaleStatus, userId: string, details: Array<{ __typename?: 'SaleDetail', _id: string, productId: string, qty: number, price: number, amount: number, product: { __typename?: 'Product', name: string, uom: Uom } }> }> } };

export type UpdateSaleMutationVariables = Exact<{
  id: Scalars['String']['input'];
  input: UpdateSaleInput;
}>;


export type UpdateSaleMutation = { __typename?: 'Mutation', updateSale: { __typename?: 'Sale', _id: string, saleDate: string, customerId: string, totalAmount: number, discount: number, netAmount: number, status: SaleStatus, userId: string, paymentMethod: PaymentMethod, shippingPrice: number, shippingAddress: { __typename?: 'ShippingAddress', _id: string, saleId: string, fullName: string, country: string, city: string, township: string, postalCode: string, address: string }, details: Array<{ __typename?: 'SaleDetail', _id: string, productId: string, qty: number, price: number, amount: number, product: { __typename?: 'Product', name: string, uom: Uom } }> } };

export type CreateUserMutationVariables = Exact<{
  input: CreateUserInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', createUser: { __typename?: 'User', _id: string, username: string, status: boolean, company: { __typename?: 'Company', name: string } } };


export const GetAllBrandsDocument = gql`
    query getAllBrands($filter: BrandFilter, $paging: OffsetPaging!) {
  getAllBrands(filter: $filter, paging: $paging) {
    pageInfo {
      hasNextPage
      hasPreviousPage
    }
    nodes {
      _id
      code
      name
      description
      image_url
      status
    }
  }
}
    `;

/**
 * __useGetAllBrandsQuery__
 *
 * To run a query within a React component, call `useGetAllBrandsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllBrandsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllBrandsQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      paging: // value for 'paging'
 *   },
 * });
 */
export function useGetAllBrandsQuery(baseOptions: Apollo.QueryHookOptions<GetAllBrandsQuery, GetAllBrandsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAllBrandsQuery, GetAllBrandsQueryVariables>(GetAllBrandsDocument, options);
      }
export function useGetAllBrandsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAllBrandsQuery, GetAllBrandsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAllBrandsQuery, GetAllBrandsQueryVariables>(GetAllBrandsDocument, options);
        }
export type GetAllBrandsQueryHookResult = ReturnType<typeof useGetAllBrandsQuery>;
export type GetAllBrandsLazyQueryHookResult = ReturnType<typeof useGetAllBrandsLazyQuery>;
export type GetAllBrandsQueryResult = Apollo.QueryResult<GetAllBrandsQuery, GetAllBrandsQueryVariables>;
export const LoginDocument = gql`
    mutation login($data: LoginInputDTO!) {
  login(input: $data) {
    accessToken
    refreshToken
    adminUser {
      _id
      username
      companyId
      role
    }
  }
}
    `;
export type LoginMutationFn = Apollo.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: Apollo.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = Apollo.MutationResult<LoginMutation>;
export type LoginMutationOptions = Apollo.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const GetAllCategoriesDocument = gql`
    query getAllCategories($filter: CategoryFilter, $paging: OffsetPaging!) {
  getAllCategories(filter: $filter, paging: $paging) {
    nodes {
      _id
      code
      name
      image_url
      description
      subCategories {
        _id
        code
        name
        image_url
        description
        subCategories {
          _id
          code
          name
          image_url
          description
          subCategories {
            _id
            code
            name
            image_url
            description
          }
        }
      }
    }
  }
}
    `;

/**
 * __useGetAllCategoriesQuery__
 *
 * To run a query within a React component, call `useGetAllCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllCategoriesQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      paging: // value for 'paging'
 *   },
 * });
 */
export function useGetAllCategoriesQuery(baseOptions: Apollo.QueryHookOptions<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>(GetAllCategoriesDocument, options);
      }
export function useGetAllCategoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>(GetAllCategoriesDocument, options);
        }
export type GetAllCategoriesQueryHookResult = ReturnType<typeof useGetAllCategoriesQuery>;
export type GetAllCategoriesLazyQueryHookResult = ReturnType<typeof useGetAllCategoriesLazyQuery>;
export type GetAllCategoriesQueryResult = Apollo.QueryResult<GetAllCategoriesQuery, GetAllCategoriesQueryVariables>;
export const GetCategoryDocument = gql`
    query getCategory($id: String!) {
  getCategory(id: $id) {
    _id
    code
    name
    image_url
    description
    subCategories {
      _id
      code
      name
      image_url
      description
      subCategories {
        _id
        code
        name
        image_url
        description
        subCategories {
          _id
          code
          name
          image_url
          description
        }
      }
    }
  }
}
    `;

/**
 * __useGetCategoryQuery__
 *
 * To run a query within a React component, call `useGetCategoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCategoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCategoryQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetCategoryQuery(baseOptions: Apollo.QueryHookOptions<GetCategoryQuery, GetCategoryQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCategoryQuery, GetCategoryQueryVariables>(GetCategoryDocument, options);
      }
export function useGetCategoryLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCategoryQuery, GetCategoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCategoryQuery, GetCategoryQueryVariables>(GetCategoryDocument, options);
        }
export type GetCategoryQueryHookResult = ReturnType<typeof useGetCategoryQuery>;
export type GetCategoryLazyQueryHookResult = ReturnType<typeof useGetCategoryLazyQuery>;
export type GetCategoryQueryResult = Apollo.QueryResult<GetCategoryQuery, GetCategoryQueryVariables>;
export const GetParentCategoryPathDocument = gql`
    query getParentCategoryPath($id: String!) {
  getParentCategoryPath(id: $id) {
    _id
    name
  }
}
    `;

/**
 * __useGetParentCategoryPathQuery__
 *
 * To run a query within a React component, call `useGetParentCategoryPathQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetParentCategoryPathQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetParentCategoryPathQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetParentCategoryPathQuery(baseOptions: Apollo.QueryHookOptions<GetParentCategoryPathQuery, GetParentCategoryPathQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetParentCategoryPathQuery, GetParentCategoryPathQueryVariables>(GetParentCategoryPathDocument, options);
      }
export function useGetParentCategoryPathLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetParentCategoryPathQuery, GetParentCategoryPathQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetParentCategoryPathQuery, GetParentCategoryPathQueryVariables>(GetParentCategoryPathDocument, options);
        }
export type GetParentCategoryPathQueryHookResult = ReturnType<typeof useGetParentCategoryPathQuery>;
export type GetParentCategoryPathLazyQueryHookResult = ReturnType<typeof useGetParentCategoryPathLazyQuery>;
export type GetParentCategoryPathQueryResult = Apollo.QueryResult<GetParentCategoryPathQuery, GetParentCategoryPathQueryVariables>;
export const GetAllProductsDocument = gql`
    query getAllProducts($filter: ProductFilter, $paging: OffsetPaging!) {
  getAllProducts(filter: $filter, paging: $paging) {
    nodes {
      _id
      name
      description
      uom
      image_url
      balanceQty
      sellingPrice
      category {
        _id
        name
      }
      brand {
        _id
        name
      }
    }
  }
}
    `;

/**
 * __useGetAllProductsQuery__
 *
 * To run a query within a React component, call `useGetAllProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllProductsQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      paging: // value for 'paging'
 *   },
 * });
 */
export function useGetAllProductsQuery(baseOptions: Apollo.QueryHookOptions<GetAllProductsQuery, GetAllProductsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAllProductsQuery, GetAllProductsQueryVariables>(GetAllProductsDocument, options);
      }
export function useGetAllProductsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAllProductsQuery, GetAllProductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAllProductsQuery, GetAllProductsQueryVariables>(GetAllProductsDocument, options);
        }
export type GetAllProductsQueryHookResult = ReturnType<typeof useGetAllProductsQuery>;
export type GetAllProductsLazyQueryHookResult = ReturnType<typeof useGetAllProductsLazyQuery>;
export type GetAllProductsQueryResult = Apollo.QueryResult<GetAllProductsQuery, GetAllProductsQueryVariables>;
export const GetProductDocument = gql`
    query getProduct($id: String!) {
  getProduct(id: $id) {
    _id
    name
    description
    uom
    image_url
    sellingPrice
    balanceQty
    category {
      _id
      name
    }
    brand {
      _id
      name
    }
  }
}
    `;

/**
 * __useGetProductQuery__
 *
 * To run a query within a React component, call `useGetProductQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetProductQuery(baseOptions: Apollo.QueryHookOptions<GetProductQuery, GetProductQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductQuery, GetProductQueryVariables>(GetProductDocument, options);
      }
export function useGetProductLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductQuery, GetProductQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductQuery, GetProductQueryVariables>(GetProductDocument, options);
        }
export type GetProductQueryHookResult = ReturnType<typeof useGetProductQuery>;
export type GetProductLazyQueryHookResult = ReturnType<typeof useGetProductLazyQuery>;
export type GetProductQueryResult = Apollo.QueryResult<GetProductQuery, GetProductQueryVariables>;
export const GetAllSalesDocument = gql`
    query getAllSales($paging: OffsetPaging!, $filter: SaleFilter!, $sorting: [SaleSort!]!) {
  getAllSales(filter: $filter, paging: $paging, sorting: $sorting) {
    nodes {
      _id
      saleDate
      customerId
      totalAmount
      discount
      netAmount
      status
      userId
      details {
        _id
        productId
        product {
          name
          uom
        }
        qty
        price
        amount
      }
    }
  }
}
    `;

/**
 * __useGetAllSalesQuery__
 *
 * To run a query within a React component, call `useGetAllSalesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllSalesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllSalesQuery({
 *   variables: {
 *      paging: // value for 'paging'
 *      filter: // value for 'filter'
 *      sorting: // value for 'sorting'
 *   },
 * });
 */
export function useGetAllSalesQuery(baseOptions: Apollo.QueryHookOptions<GetAllSalesQuery, GetAllSalesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAllSalesQuery, GetAllSalesQueryVariables>(GetAllSalesDocument, options);
      }
export function useGetAllSalesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAllSalesQuery, GetAllSalesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAllSalesQuery, GetAllSalesQueryVariables>(GetAllSalesDocument, options);
        }
export type GetAllSalesQueryHookResult = ReturnType<typeof useGetAllSalesQuery>;
export type GetAllSalesLazyQueryHookResult = ReturnType<typeof useGetAllSalesLazyQuery>;
export type GetAllSalesQueryResult = Apollo.QueryResult<GetAllSalesQuery, GetAllSalesQueryVariables>;
export const UpdateSaleDocument = gql`
    mutation updateSale($id: String!, $input: UpdateSaleInput!) {
  updateSale(id: $id, updateSaleInput: $input) {
    _id
    saleDate
    customerId
    totalAmount
    discount
    netAmount
    status
    userId
    paymentMethod
    shippingAddress {
      _id
      saleId
      fullName
      country
      city
      township
      postalCode
      address
    }
    shippingPrice
    details {
      _id
      productId
      product {
        name
        uom
      }
      qty
      price
      amount
    }
  }
}
    `;
export type UpdateSaleMutationFn = Apollo.MutationFunction<UpdateSaleMutation, UpdateSaleMutationVariables>;

/**
 * __useUpdateSaleMutation__
 *
 * To run a mutation, you first call `useUpdateSaleMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSaleMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSaleMutation, { data, loading, error }] = useUpdateSaleMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateSaleMutation(baseOptions?: Apollo.MutationHookOptions<UpdateSaleMutation, UpdateSaleMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateSaleMutation, UpdateSaleMutationVariables>(UpdateSaleDocument, options);
      }
export type UpdateSaleMutationHookResult = ReturnType<typeof useUpdateSaleMutation>;
export type UpdateSaleMutationResult = Apollo.MutationResult<UpdateSaleMutation>;
export type UpdateSaleMutationOptions = Apollo.BaseMutationOptions<UpdateSaleMutation, UpdateSaleMutationVariables>;
export const CreateUserDocument = gql`
    mutation createUser($input: CreateUserInput!) {
  createUser(createUserInput: $input) {
    _id
    username
    company {
      name
    }
    status
  }
}
    `;
export type CreateUserMutationFn = Apollo.MutationFunction<CreateUserMutation, CreateUserMutationVariables>;

/**
 * __useCreateUserMutation__
 *
 * To run a mutation, you first call `useCreateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUserMutation, { data, loading, error }] = useCreateUserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateUserMutation(baseOptions?: Apollo.MutationHookOptions<CreateUserMutation, CreateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateUserMutation, CreateUserMutationVariables>(CreateUserDocument, options);
      }
export type CreateUserMutationHookResult = ReturnType<typeof useCreateUserMutation>;
export type CreateUserMutationResult = Apollo.MutationResult<CreateUserMutation>;
export type CreateUserMutationOptions = Apollo.BaseMutationOptions<CreateUserMutation, CreateUserMutationVariables>;