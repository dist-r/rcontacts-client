import { useQuery, useMutation } from "@tanstack/vue-query";
import { login, type UserLogin, type UserRegister, register, getUser } from "../service/user.service";

export async function useUserLogin(){
  const {mutateAsync: loginUserMutateAsync, error: loginUserError, isPending: isFetchingLoginUser} = useMutation({
    mutationFn: (data: UserLogin) =>  login(data),
    onSuccess: () => console.log("User Login Succesfully")
  })
  return {
    loginUserMutateAsync,
    loginUserError,
    isFetchingLoginUser
  }
}

export async function useUserRegister(){
  const {mutateAsync: registerUserMutateAsync, error: registerUserError, isPending: isFetchingRegisterUser } = useMutation({
    mutationFn: (data: UserRegister) => register(data),
    onSuccess: () => console.log("User Register Succesfully")
  })
  return {
    registerUserMutateAsync,
    registerUserError, 
    isFetchingRegisterUser
  }
}

export async function useUserProfile(){
  const {data: user, error: userProfileError, isPending: isFethingProfileUser } = useQuery({
    queryKey: ["profileUser"],
    queryFn: getUser
  })

  return {
    user,
    userProfileError,
    isFethingProfileUser,
  }
}