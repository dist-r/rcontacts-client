import { api } from "../api/axios";

export async function createContact(data: ContactData): Promise<ContactDataResponse>{
  try {
    const result = await api.post('contacs', {...data}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
    const dataRespone: ContactDataResponse = {
      id:  result.data.data.id as string,
      name: result.data.data.name as string,
      email: result.data.data.eamil as string,
      phone: result.data.data.phone as string
    }
    return dataRespone
  } catch (err: any){
    if(err.respone){
      throw new Error(err.response.data.message || "failed to create contact")
    } else {
      throw new Error("Network error")
    }
  }
}

export async function getAllContacts(): Promise<ContactDataResponse[]> {
  try{
    const result = await api.get(`contacts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    const data : ContactDataResponse[] = result.data.data.map((data: string) => data);
    return data
  } catch (err : any){
    if(err.respone){
      throw new Error(err.response.data.message || "failed to get all contacs")
    } else {
      throw new Error("Network error")
    }
  }
}

export async function updateContact(data: Partial<ContactData>): Promise<ContactDataResponse>{
  try {
    const result = await api.put('contacs', {...data}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
    const dataRespone: ContactDataResponse = {
      id:  result.data.data.id as string,
      name: result.data.data.name as string,
      email: result.data.data.eamil as string,
      phone: result.data.data.phone as string
    }
    return dataRespone
  } catch (err: any){
    if(err.respone){
      throw new Error(err.response.data.message || "failed to update contact")
    } else {
      throw new Error("Network error")
    }
  }
}

export async function deleteContact(idContact: string): Promise<ContactDataResponse>{
  try {
    const result = await api.delete(`/contacts/${idContact}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    const dataRespone: ContactDataResponse = {
      id:  result.data.data.id as string,
      name: result.data.data.name as string,
      email: result.data.data.eamil as string,
      phone: result.data.data.phone as string
    }
    return dataRespone
  } catch (err: any){
    if(err.respone){
      throw new Error(err.response.data.message || "failed to update contact")
    } else {
      throw new Error("Network error")
    }
  }
}

export type ContactData = {
  name: string,
  email: string,
  phone: string,
}

export type ContactDataResponse = {
  id: string,
  name: string,
  email: string,
  phone: string,
}