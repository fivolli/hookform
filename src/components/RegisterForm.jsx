import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "./RegisterForm.css";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    toast.success("Регистрация прошла успешно!");
    reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="form__title">Регистрация</h2>

      <div className="form__group">
        <input
          className="form__input"
          placeholder="Имя"
          {...register("name", { required: "Введите имя" })}
        />
        {errors.name && <p className="form__error">{errors.name.message}</p>}
      </div>

      <div className="form__group">
        <input
          className="form__input"
          placeholder="Email"
          {...register("email", {
            required: "Введите email",
          })}
        />
        {errors.email && <p className="form__error">{errors.email.message}</p>}
      </div>

      <div className="form__group">
        <input
          type="password"
          className="form__input"
          placeholder="Пароль"
          {...register("password", {
            required: "Введите пароль",
            minLength: {
              value: 6,
              message: "Минимум 6 символов",
            },
          })}
        />
        {errors.password && <p className="form__error">{errors.password.message}</p>}
      </div>

      <div className="form__group">
        <input
          type="password"
          className="form__input"
          placeholder="Подтвердите пароль"
          {...register("confirmPassword", {
            required: "Подтвердите пароль",
            validate: (value) =>
              value === getValues("password") || "Пароли не совпадают",
          })}
        />
        {errors.confirmPassword && <p className="form__error">{errors.confirmPassword.message}</p>}
      </div>

      <button className="form__button">Зарегистрироваться</button>
    </form>
  );
}