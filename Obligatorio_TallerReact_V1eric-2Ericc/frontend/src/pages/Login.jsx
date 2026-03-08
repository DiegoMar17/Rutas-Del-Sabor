import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Utensils, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({ username: '', name: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(loginData);
    setLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await register(registerData);
    setLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1651744873274-5b1eb5e02586?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBnb3VybWV0JTIwYnVyZ2VyJTIwb24lMjB3b29kZW4lMjB0YWJsZXxlbnwwfHx8fDE3NzI1ODEzMTh8MA&ixlib=rb-4.1.0&q=85"
          alt="Delicious food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/40 flex items-center justify-center">
          <div className="text-white text-center px-8">
            <h2 className="font-playfair text-5xl font-bold mb-4 italic">Rutas del Sabor</h2>
            <p className="text-xl">Descubre y comparte experiencias gastronómicas</p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-8 rounded-full"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary rounded-full p-3">
                <Utensils className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="font-playfair text-3xl font-bold italic">Bienvenido</h1>
            </div>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8" data-testid="auth-tabs">
                <TabsTrigger value="login" data-testid="login-tab">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="register" data-testid="register-tab">Registrarse</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-6" data-testid="login-form">
                  <div>
                    <Label htmlFor="login-username" className="text-sm font-medium mb-2 block">
                      Usuario
                    </Label>
                    <Input
                      id="login-username"
                      type="text"
                      placeholder="Tu nombre de usuario"
                      value={loginData.username}
                      onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="login-username-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="login-password" className="text-sm font-medium mb-2 block">
                      Contraseña
                    </Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Tu contraseña"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="login-password-input"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                    disabled={loading}
                    data-testid="login-submit-button"
                  >
                    {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-6" data-testid="register-form">
                  <div>
                    <Label htmlFor="register-username" className="text-sm font-medium mb-2 block">
                      Usuario
                    </Label>
                    <Input
                      id="register-username"
                      type="text"
                      placeholder="Elige un nombre de usuario"
                      value={registerData.username}
                      onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="register-username-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-name" className="text-sm font-medium mb-2 block">
                      Nombre Completo
                    </Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Tu nombre completo"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="register-name-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-password" className="text-sm font-medium mb-2 block">
                      Contraseña
                    </Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Crea una contraseña"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      className="rounded-xl"
                      required
                      data-testid="register-password-input"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                    disabled={loading}
                    data-testid="register-submit-button"
                  >
                    {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
