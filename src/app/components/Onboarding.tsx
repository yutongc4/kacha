import { useState } from "react";
import { useNavigate } from "react-router";
import { Globe, Camera, Bell, CheckCircle2, ArrowRight, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { languages } from "../lib/mockData";

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [additionalLanguages, setAdditionalLanguages] = useState<string[]>([]);

  const handleLanguageSelect = (code: string) => {
    setSelectedLanguage(code);
  };

  const toggleAdditionalLanguage = (code: string) => {
    if (additionalLanguages.includes(code)) {
      setAdditionalLanguages(additionalLanguages.filter(l => l !== code));
    } else {
      setAdditionalLanguages([...additionalLanguages, code]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Save onboarding completion and navigate to home
      localStorage.setItem('onboarding_complete', 'true');
      localStorage.setItem('preferred_language', selectedLanguage);
      localStorage.setItem('additional_languages', JSON.stringify(additionalLanguages));
      navigate('/home');
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedLanguage !== '';
    return true;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Progress Indicator */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                s <= step ? 'bg-blue-600' : 'bg-blue-200'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Choose Preferred Language */}
        {step === 1 && (
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl mb-3">Welcome! Bienvenido!</h1>
            <p className="text-gray-600 mb-8">
              Choose your preferred language for translations
            </p>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selectedLanguage === lang.code
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{lang.name}</span>
                    {selectedLanguage === lang.code && (
                      <CheckCircle2 className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Additional Languages */}
        {step === 2 && (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl mb-3">Family Languages</h1>
            <p className="text-gray-600 mb-8">
              Select any other languages spoken in your household (optional)
            </p>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {languages
                .filter(l => l.code !== selectedLanguage)
                .map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => toggleAdditionalLanguage(lang.code)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      additionalLanguages.includes(lang.code)
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{lang.name}</span>
                      {additionalLanguages.includes(lang.code) && (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}

        {/* Step 3: How It Helps */}
        {step === 3 && (
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="w-10 h-10 text-purple-600" />
            </div>
            <h1 className="text-3xl mb-3">How It Works</h1>
            <p className="text-gray-600 mb-8">
              We help you understand important mail in your language
            </p>

            <div className="space-y-6 text-left">
              <Card className="p-6 border-2 border-purple-100">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Camera className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">1. Take a Photo</h3>
                    <p className="text-gray-600">
                      Scan any letter, bill, or official document
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 border-blue-100">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">2. AI Translation</h3>
                    <p className="text-gray-600">
                      Get instant translation in your language
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 border-green-100">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">3. Know What to Do</h3>
                    <p className="text-gray-600">
                      Get clear action steps and deadline reminders
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Step 4: Permissions */}
        {step === 4 && (
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell className="w-8 h-8 text-orange-600" />
            </div>
            <h1 className="text-3xl mb-3">Enable Permissions</h1>
            <p className="text-gray-600 mb-8">
              We need a few permissions to help you best
            </p>

            <div className="space-y-4 mb-8">
              <Card className="p-6 border-2 border-gray-200">
                <div className="flex items-start gap-4">
                  <Camera className="w-6 h-6 text-blue-600 mt-1" />
                  <div className="text-left">
                    <h3 className="text-lg mb-1">Camera Access</h3>
                    <p className="text-gray-600">
                      To scan and photograph documents
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 border-gray-200">
                <div className="flex items-start gap-4">
                  <Bell className="w-6 h-6 text-orange-600 mt-1" />
                  <div className="text-left">
                    <h3 className="text-lg mb-1">Notifications</h3>
                    <p className="text-gray-600">
                      For deadline reminders and important notices
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <p className="text-sm text-gray-500">
              You can change these permissions anytime in your device settings
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex gap-4">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="flex-1"
            >
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            {step === 4 ? 'Get Started' : 'Continue'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {step === 2 && (
          <button
            onClick={handleNext}
            className="w-full mt-4 text-gray-600 hover:text-gray-800"
          >
            Skip for now
          </button>
        )}
      </div>
    </div>
  );
}
