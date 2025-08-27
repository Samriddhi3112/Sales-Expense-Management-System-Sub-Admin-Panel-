export function isLoggedIn(userType) {
  const sessionStr = getObject(userType);
  let token = "";
  try {
    const session = sessionStr ? JSON.parse(sessionStr) : {};
    token = session?.data?.jwtToken || "";
  } catch (e) {
    console.error("Failed to parse session", e);
  }
  return token;
}


export function getObject(key) {
  if (typeof window !== "undefined" && window.localStorage) {
    return window.localStorage.getItem(key);
  }
}


  
  // export function getObject(key) {
  //   if (window && window.localStorage) {
  //     return window.localStorage.getItem(key);
  //   }
  // }
  