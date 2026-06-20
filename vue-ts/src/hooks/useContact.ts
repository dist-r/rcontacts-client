import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { createContact, deleteContact, getAllContacts, updateContact } from "../service/contact.service";
import type { ContactData } from "../service/contact.service";

export async function useGetContacts(){
  const {data: constacs, isPending: isFetchingContacts, error: fetchContactsError} = useQuery({
    queryKey: ["contacts"],
    queryFn: getAllContacts
  });
  return {
    constacs,
    isFetchingContacts,
    fetchContactsError, 
  }
}

export async function useCreateContact() {
  const queryClient = useQueryClient()
  const {mutateAsync: createContactMutate, isPending: isFetchingCreateContact, error: createContactError} =  useMutation({
    mutationFn: (data: ContactData ) => createContact(data),
    onSuccess: () => { queryClient.invalidateQueries({queryKey: ['contacts']})}
  });
  return {
    createContactMutate,
    isFetchingCreateContact,
    createContactError,
  }
}

export async function useDeleteContact(){
  const queryClient = useQueryClient();
  const {mutateAsync: deleteContactMutateAsync, error: deleteContactError, isPending: isFethingDeleteContact, } = useMutation({
    mutationFn: (id: string) => deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["contacts"]})
    }
  })
  return {
    deleteContactMutateAsync,
    deleteContactError,
    isFethingDeleteContact
  }
}

export async function useUpdateContact(){
  const queryClient = useQueryClient()
  const {mutateAsync: updateContactMutateAsync, error: updateContactError, isPending: isFetchingUpdatingContact} = useMutation({
    mutationFn: (data: ContactData) => updateContact(data),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["contacts"]})
    }
  })
  return {
    updateContactMutateAsync,
    updateContactError,
    isFetchingUpdatingContact,
  }
}