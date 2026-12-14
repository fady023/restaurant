// بيحوّل أي خطأ من Laravel لرسالة نصية واحدة
export const getErrorMessage = (err) => {
  const errors = err.response?.data?.errors;          // أخطاء الـ validation (422)
  if (errors) return Object.values(errors).flat().join(" ");
  return err.response?.data?.message || "Something went wrong";
};

// بيركّب رابط الصورة الكامل من المسار اللي في الداتابيز
export const imgUrl = (path) =>
  path ? `${process.env.REACT_APP_API_URL}/${path}` : "";