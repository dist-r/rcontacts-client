import { api } from "../api/axios";

export async function register(user: UserRegister): Promise<RegisterResponse> {
  try {
    const result = await api.post("/auth/register", user)
    const data : RegisterResponse = {
      name: result.data.data.name,
      username: result.data.data.username,
      email: result.data.data.email,
    }
    return data
  } catch (error: any) {
    if(error.response){
      throw new Error(error.response.data.message || "Registration failed")
    } else {
      throw new Error("Network Error")
    }
  }
}

export async function login(user: UserLogin): Promise<string> {
  
  try {
    const result =  await api.post("/auth/login", user)
    return result.data.data.token as string
  } catch (error: any) {
    if(error.response){
      throw new Error(error.response.data.message || "Login failed")
    } else {
      throw new Error("Network Error")
    }
  }
  
}

export async function logout(): Promise<Error> {
  throw new Error("Unimplemented Method")
}

export async function getUser(): Promise<UserData> {

  try {
    const result = await api.get("/users/profile", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    const userData: UserData = {
      id: result.data.data.id,
      name: result.data.data.name,
      username: result.data.data.username,
      email: result.data.data.email,
    }
    return userData
  } catch (err : any){
    if(err.response){
      throw new Error(err.response.data.message || "Fauled to fetch user profile")
    } else {
      throw new Error("Network Error")
    }
  }

}

export type UserData = {
  id: string,
  name: string,
  username: string,
  email: string,
}

export type UserRegister = {
  name: string,
  username: string,
  email: string,
  password: string
}

export type RegisterResponse = {
  name: string,
  username: string,
  email: string,
}

export type UserLogin = {
  username: string,
  password: string
}