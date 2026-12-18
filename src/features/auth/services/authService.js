// Mock authentication adapter; replace with API calls when backend auth is available.
export async function signIn(credentials){return {name:'Alex Morgan',email:credentials.email};}
export async function signOut(){return true;}
