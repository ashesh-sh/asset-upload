import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { useDispatch, useSelector } from 'react-redux';
import { getCaptcha, login } from '../store/login/login-actions';
import { useNavigate } from 'react-router-dom';
import translateLang from '../config/locale';
import ChooseProductModal from '../components/Modals/ChooseProductModal';
import ReCAPTCHA from 'react-google-recaptcha';

function Login() {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(true);
  const [captchaError, setCaptchaError] = useState('');

  useEffect(() => {
    dispatch(getCaptcha());
  }, []);
  const { captcha, isAuthenticated } = useSelector(state => state.login);
  const [body, setBody] = useState({
    username: '',
    password: '',
    code: '',
  });
  const navigate = useNavigate();
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated]);
  const loginHandler = e => {
    e.preventDefault();

    // Validate captcha before submitting
    if (!body.code || body.code.trim() === '') {
      setCaptchaError('Captcha is required');
      return;
    } else if (body.code !== captchaText) {
      setCaptchaError('Invalid captcha');
      return;
    }

    // Clear any previous error when submitting
    setCaptchaError('');
    dispatch(login(body));
  };
  const onChangeHandler = e => {
    setBody(body => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const languageChangeHandler = e => {
    localStorage.setItem('language', e.target.value);
    window.location.reload();
  };

  const platformCheckHandler = () => {
    setModalOpen(modalOpen => !modalOpen);
  };

  let plat = '';
  const environment = localStorage.getItem('env');
  switch (environment) {
    case 'hrDev':
      plat = 'Heist Room Dev';
      break;
    case 'hrProd':
      plat = 'Heist Room Production';
      break;

    default:
      plat = 'Heist Room Dev';
      break;
  }

  return (
    <>
      <div className="main flex flex-col gap-5 items-center justify-center w-full h-full bg-black opacity-70">
        <div className="card flex flex-col items-center gap-4  min-w-max w-full md:w-[40%] lg:w-[30%] bg-slate-200 rounded-xl shadow-xl p-5">
          <h1 className="font-black text-xl">{translateLang('welcome_back')}</h1>
          <h6 className="">
            You are using{' '}
            <span className="font-dark underline cursor-pointer" onClick={platformCheckHandler}>
              {plat}
            </span>
          </h6>
          <form className="flex flex-col gap-7 w-full z-0" onSubmit={loginHandler}>
            <label htmlFor="username" className="input-group flex items-stretch relative w-full">
              <span className="flex items-center bg-cyan-600 border border-r-0 px-2 rounded-md rounded-r-none">
                <Icon icon="mdi:user" className="text-2xl text-white" />
              </span>

              <input
                type="text"
                id="username"
                name="username"
                onChange={onChangeHandler}
                value={body.username}
                placeholder={translateLang('enter_your_username')}
                className="py-2 px-2 rounded-md rounded-l-none bg-none border border-cyan-600 border-l-0 w-full"
              />
            </label>

            <label htmlFor="password" className="input-group flex items-stretch relative w-full">
              <span className="flex items-center bg-cyan-600 border border-r-0 px-2 rounded-md rounded-r-none">
                <Icon icon="material-symbols:lock" className="text-2xl text-white" />
              </span>

              <input
                type="password"
                id="password"
                name="password"
                onChange={onChangeHandler}
                value={body.password}
                placeholder={translateLang('enter_your_password')}
                className="py-2 px-2 rounded-md rounded-l-none bg-none border border-cyan-600 border-l-0 w-full"
              />
            </label>
            <div className="flex flex-col">
              {captchaError && <div className="text-red-500 text-sm mb-1">{captchaError}</div>}
              <div className="flex">
                <label htmlFor="captcha" className="input-group flex items-stretch relative w-2/3">
                  <span className="flex items-center bg-cyan-600 border border-r-0 px-2 rounded-md rounded-r-none">
                    <Icon icon="material-symbols:security" className="text-2xl text-white" />
                  </span>

                  <input
                    type="text"
                    id="captcha"
                    name="code"
                    onChange={onChangeHandler}
                    value={body.code}
                    placeholder={translateLang('enter_captcha_code')}
                    className={`py-2 px-2 rounded-md rounded-l-none bg-none border border-cyan-600 border-l-0 w-full ${captchaError ? 'border-red-500' : ''}`}
                  />
                </label>
                <span className="svg-captcha inline-flex" dangerouslySetInnerHTML={{ __html: captcha }}></span>
                <ReCAPTCHA
                  sitekey="6LcUAfgqAAAAAN9-zm54lbcnQmwv5k0jGlrILW-6"
                  // onChange={onChange}
                />
                ,
              </div>
            </div>

            <input type="submit" className="btn btn-primary py-2" value={translateLang('login')} />
            <footer className="flex justify-between items-center group">
              <div className="lang relative ">
                <select
                  name="lang"
                  id="lang"
                  value={localStorage.getItem('language') ?? 'en'}
                  className="form-select rounded-xl"
                  onChange={languageChangeHandler}
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>

              <p className="text-xs">Version 1.0.0.1</p>
            </footer>
          </form>
        </div>
      </div>
      <ChooseProductModal open={modalOpen} setModalOpen={setModalOpen} platformCheckHandler={platformCheckHandler} />
    </>
  );
}

export default Login;
