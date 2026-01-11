import { Buffer } from 'buffer';
import Cookies from 'universal-cookie';
//import { UserTokenWithData } from './generated/adminService';
// import { Response, Request } from 'express';
import { IncomingMessage, ServerResponse } from 'http';
import { getCookie, setCookie } from '.';

const allowedPaths = ['/login', '/register', '/resetpassword'];


export type ExtendedUserToken = {
    accessToken?: string;
    refreshToken?: string;
    // expiredAccessTokenAt?: number;
    // expiredRefreshTokenAt?: number;
};


const redirectTo = (to: string, res: ServerResponse) => {
  res.writeHead(302, { Location: to });
  res.end();
};

export const getTokens = (): ExtendedUserToken => {
  //const cookies = new Cookies();
  const accessToken = getCookie('accessToken');
  const refreshToken = getCookie('refreshToken');
  const expiredAccessTokenAt = getCookie('expiredAccessTokenAt');
  const expiredRefreshTokenAt = getCookie('expiredRefreshTokenAt');

  return {
    accessToken: accessToken ? accessToken : undefined,
    refreshToken: refreshToken ? refreshToken : undefined,
    // expiredAccessTokenAt: expiredAccessTokenAt ? expiredAccessTokenAt : undefined,
    // expiredRefreshTokenAt: expiredRefreshTokenAt ? expiredRefreshTokenAt : undefined,
  };
  
};

export default function authenticate(req: IncomingMessage, res: ServerResponse) {
  const cookies = new Cookies(req.headers.cookie);
  const token = cookies.get('accessToken');
  const { url } = req;
  if (!token){
    redirectTo('/login', res);
  }
  // const path =   //url.split('?')[0]; // remove query string
  // if (!token && !allowedPaths.includes(path)) {
  //   redirectTo('/login', res);
  // } else if (token && path === '/login') {
  //   redirectTo('/', res);
  // }
}

export type UserTokenWithData = {
  accessToken: string;
  refreshToken: string;
  adminUser: any;
};

export const saveToken = (
  { accessToken, refreshToken, adminUser }: UserTokenWithData
) => {
  const now = Math.round(+new Date() / 1000);

  const accessTokenPayload = JSON.parse(
    Buffer.from(accessToken.split('.')[1], 'base64').toString('utf8'),
  );
  const refreshTokenPayload = JSON.parse(
    Buffer.from(refreshToken.split('.')[1], 'base64').toString('utf8'),
  );

  const { iat, exp } = accessTokenPayload;
  const { exp: expRefreshToken } = refreshTokenPayload;

  const timeDifference = +iat - now;

  const expiredAccessTokenAt = +exp + timeDifference;
  const expiredRefreshTokenAt = +expRefreshToken + timeDifference;

  if (adminUser) {
    localStorage.setItem('role', adminUser.role);
  }

  setCookie('accessToken', accessToken);
  setCookie('refreshToken', refreshToken);
  setCookie('expiredAccessTokenAt', expiredAccessTokenAt);
  setCookie('expiredRefreshTokenAt', expiredRefreshTokenAt);


};

export const GetNewRefreshToken = async (oldAccessToken: string, oldRefreshToken: string) => {
  const query = JSON.stringify({
    query: `mutation {
      userRefreshToken(refreshToken: "${oldRefreshToken}", accessToken: "${oldAccessToken}") {
        accessToken
        refreshToken
      }
    }`,
  });

  return fetch("https://shoppylife-api.sourcenetsolution.com/graphql", {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: query,
  })
    .then((resp) => resp.json())
    .then((resp) => resp.data);
};