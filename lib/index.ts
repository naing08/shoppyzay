import Cookies from 'js-cookie';

export function filename(fileName: string){
    if (fileName.match(/aiGeneratedVoice/g)) {
      return `voice-${fileName}`;
    }
    if (fileName.match(/([0-9a-zA-Z\._-]+.(png|PNG|gif|GIF|jp[e]?g|JP[E]?G))/g)) {
      return `image-${fileName}`;
    }
    if (fileName.match(/\.(mp4|ogv|avi|flv|wmv|mov)$/gi)) {
      return `video-${fileName}`;
    }
    if (fileName.match(/(\.mp3)/gim)) {
      return `audio-${fileName}`;
    }
  };
  
  export function readableEnum(value: string) {
    return value.length < 4
      ? value
      : value
          .split('_')
          .map((v) => v[0] + v.slice(1).toLowerCase())
          .join(' ');
  }
  
  export const flatten = (list: Array<any>, depth?: number) => {
    depth = typeof depth === 'number' ? depth : Infinity;
  
    function coreFlatten(list: any[], d: number): any[] {
      return list.reduce<any[]>((acc, item) => {
        return acc.concat(
          Array.isArray(item) && d > 0
            ? coreFlatten(item, d - 1)
            : item
        );
      }, []);
    }
  
    if (depth > 0) {
      return coreFlatten(list, 1);
    }
    if (Array.isArray(list)) {
      return list.slice();
    }
    return list;
  };
  
  const special = [
    'zeroth',
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eighth',
    'ninth',
    'tenth',
    'eleventh',
    'twelfth',
    'thirteenth',
    'fourteenth',
    'fifteenth',
    'sixteenth',
    'seventeenth',
    'eighteenth',
    'nineteenth',
  ];
  const deca = ['twent', 'thirt', 'fort', 'fift', 'sixt', 'sevent', 'eight', 'ninet'];
  
  export const stringifyNumber = (n: number) => {
    if (n < 20) return special[n];
    if (n % 10 === 0) return deca[Math.floor(n / 10) - 2] + 'y';
    return deca[Math.floor(n / 10) - 2] + 'y-' + special[n % 10];
  };
  
  export const capitalize = (s: string) => {
    if (typeof s !== 'string') return '';
    return `${s.charAt(0).toUpperCase()}${s.slice(1).toLowerCase()}`;
  };
  
  export const maskedString = (unmasked: string, masked: string, index: number) => {
    const newMasked = masked ?? unmasked;
  
    const formattedMasked = newMasked.substr(0, unmasked.length);
    const splittedUnMasked = unmasked.split('');
    const splittedMasked = formattedMasked.split('');
  
    const letters = splittedUnMasked.map((_, letterIndex) => {
      if (index === letterIndex) {
        return splittedMasked[letterIndex] === '_' ? splittedUnMasked[letterIndex] : '_';
      }
      return splittedMasked[letterIndex];
    });
  
    return letters.join('');
  };
  
  /**
   * @returns true status is `PUBLISHED`
   * @param courseStatus
   */
  // export const lockFieldsIfPublished = (courseStatus) => {
  //   return courseStatus === CourseStatus.PUBLISHED ? true : false;
  // };

  export const setCookie = (name: string, value: any, options?: Cookies.CookieAttributes) => {
    Cookies.set(name, value, options);
  };
  
  // Function to get a cookie
  export const getCookie = (name: string) => {
    return Cookies.get(name);
  };
  
  // Function to remove a cookie
  export const removeCookie = (name: string, options?: Cookies.CookieAttributes) => {
    Cookies.remove(name, options);
  };
  