import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Undo2, User } from 'lucide-react';
import { NuvemUpLogo } from './NuvemUpLogo';
import { validateLoginCredentials } from '../data/nuvemupContent';

interface LoginViewProps {
  onBackToSite: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onBackToSite }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [recoveryUser, setRecoveryUser] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSuccess(null);
    const result = validateLoginCredentials(username, password);
    if (!result.valid) {
      setErrorMsg(result.error);
      return;
    }
    setErrorMsg(null);
    setAuthSuccess(`Sessão iniciada para ${username.trim()}. Redirecionando para o servidor...`);
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryUser.trim()) {
      setErrorMsg('Informe seu Código.nome ou e-mail cadastrado.');
      return;
    }
    setErrorMsg(null);
    setRecoverySent(true);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#070B22] lg:grid-cols-12">
      {/* Left Hero Photo Panel (~58% width on desktop) */}
      <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden p-8 sm:p-12 lg:col-span-7 lg:min-h-screen">
        <img
          src="/assets/aistudio/bg_406fab92.png"
          alt="Gestora sorrindo com tablet no escritório utilizando NuvemUP"
          width={1204}
          height={1080}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Subtle bottom readability scrim for tagline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'linear-gradient(to top, rgba(7, 10, 22, 0.86) 0%, rgba(7, 10, 22, 0.32) 55%, rgba(7, 10, 22, 0) 100%)',
          }}
        />

        {/* Top-left Logo */}
        <div className="relative z-10">
          <button
            type="button"
            onClick={onBackToSite}
            aria-label="NuvemUP — Voltar para o site"
            className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A3F754]"
          >
            <NuvemUpLogo className="h-8 w-auto sm:h-9" />
          </button>
        </div>

        {/* Bottom-left Tagline + Line + 8-point Starburst */}
        <div className="relative z-10 mt-12">
          <p className="font-display text-[30px] leading-[1.1] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[46px]">
            <span className="block font-light">A nuvem para quem</span>
            <span className="mt-1 flex items-center gap-4">
              <span className="font-bold text-[#A3F754]">não é de TI</span>
              <span className="hidden h-[2px] w-28 bg-white/90 sm:inline-block" aria-hidden="true" />
              <svg
                viewBox="0 0 36 36"
                className="hidden h-8 w-8 text-white sm:inline-block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 2V34M2 18H34M6.7 6.7L29.3 29.3M29.3 6.7L6.7 29.3"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>
        </div>
      </div>

      {/* Right Navy Login Form Panel (~42% width on desktop) */}
      <div
        className="relative flex flex-col items-center justify-center px-6 py-16 lg:col-span-5 lg:px-12"
        style={{
          background:
            'radial-gradient(circle at 90% 95%, #193898 0%, #0A133C 48%, #06091E 100%)',
        }}
      >
        {/* Top-right Circular Back Button */}
        <button
          type="button"
          onClick={onBackToSite}
          aria-label="Voltar para a página inicial"
          className="absolute top-6 right-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#A3F754]/80 text-[#A3F754] transition-all duration-200 hover:bg-[#A3F754] hover:text-[#070A16] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3F754]"
        >
          <Undo2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="w-full max-w-[330px]">
          {!forgotMode ? (
            <>
              <h1 className="font-display text-[22px] font-bold text-white">Bem-vindo(a)</h1>
              <p className="mt-1 text-[14px] text-slate-300">
                Faça login para acessar sua conta
              </p>

              <form onSubmit={handleLoginSubmit} noValidate className="mt-6 space-y-3.5">
                <div className="relative">
                  <label htmlFor="login-user" className="sr-only">
                    Código.nome
                  </label>
                  <User
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-user"
                    name="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Código.nome (ex: 123456.Pedro)"
                    className="w-full rounded-full bg-white py-3 pr-4 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#A3F754] focus:outline-none sm:text-[14px]"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="login-password" className="sr-only">
                    Senha
                  </label>
                  <Lock
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Senha"
                    className="w-full rounded-full bg-white py-3 pr-11 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#A3F754] focus:outline-none sm:text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute top-1/2 right-3.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {errorMsg && (
                  <p role="alert" className="px-2 text-[14px] text-rose-300">
                    {errorMsg}
                  </p>
                )}

                {authSuccess && (
                  <p
                    role="status"
                    className="rounded-xl border border-[#A3F754]/40 bg-[#A3F754]/10 px-3.5 py-2.5 text-[14px] text-[#A3F754]"
                  >
                    {authSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 w-full cursor-pointer rounded-full bg-[#A3F754] py-3 text-[14px] font-semibold text-[#070A16] shadow-[0_8px_24px_rgba(163,247,84,0.25)] transition-all duration-200 hover:bg-[#B4FF6B] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3F754]"
                >
                  Login
                </button>
              </form>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setAuthSuccess(null);
                    setForgotMode(true);
                  }}
                  className="cursor-pointer text-[14px] text-slate-300 transition-colors hover:text-white"
                >
                  Esqueci a senha
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-[22px] font-bold text-white">Recuperar senha</h1>
              <p className="mt-1 text-[14px] text-slate-300">
                Informe seu Código.nome ou e-mail para receber as instruções de acesso
              </p>

              <form onSubmit={handleRecoverySubmit} noValidate className="mt-6 space-y-3.5">
                <div className="relative">
                  <label htmlFor="recovery-user" className="sr-only">
                    Código.nome ou e-mail
                  </label>
                  <User
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="recovery-user"
                    type="text"
                    value={recoveryUser}
                    onChange={(e) => {
                      setRecoveryUser(e.target.value);
                      setErrorMsg(null);
                      setRecoverySent(false);
                    }}
                    placeholder="Código.nome ou e-mail"
                    className="w-full rounded-full bg-white py-3 pr-4 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#A3F754] focus:outline-none sm:text-[14px]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="px-2 text-[14px] text-rose-300">
                    {errorMsg}
                  </p>
                )}

                {recoverySent && (
                  <p
                    role="status"
                    className="rounded-xl border border-[#A3F754]/40 bg-[#A3F754]/10 px-3.5 py-2.5 text-[14px] text-[#A3F754]"
                  >
                    Instruções enviadas para o e-mail vinculado a {recoveryUser.trim()}.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#A3F754] py-3 text-[14px] font-semibold text-[#070A16] transition-all duration-200 hover:bg-[#B4FF6B] active:scale-[0.96]"
                >
                  Enviar link de recuperação
                </button>
              </form>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setRecoverySent(false);
                    setForgotMode(false);
                  }}
                  className="cursor-pointer text-[14px] text-slate-300 transition-colors hover:text-white"
                >
                  Voltar para o login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
