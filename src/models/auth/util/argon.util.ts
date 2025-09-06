import argon2 from "argon2";

export const createArgonHash = async (textValue: string): Promise<string> => {
  return await argon2.hash(textValue);
};

export const verifyArgonHash = async (
  textValue: string,
  hashedValue: string
): Promise<boolean> => {
  return await argon2.verify(hashedValue, textValue);
};
