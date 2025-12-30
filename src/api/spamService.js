import axiosInstance from "./axiosInstance";

export const spamService={
    checkSpam:(message) => axiosInstance.post("spam-checker/check",{message})
}