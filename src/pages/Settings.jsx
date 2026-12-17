import { useState, useEffect } from "react";
import CustomSelect from "../components/CustomSelect";

const defaultSettings = {
  businessName: "FinPulse Demo",
  email: "",
  dateFormat: "DD/MM/YYYY",
  theme: "light",
};

function Settings({ onDateFormatChange, onThemeChange }) {
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("finpulse-settings");

    return savedSettings
      ? { ...defaultSettings, ...JSON.parse(savedSettings) }
      : defaultSettings;
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;

    const timer = setTimeout(() => {
      setSaved(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [saved]);

  function handleChange(event) {
    const { name, value } = event.target;

    setSettings((previousSettings) => ({
      ...previousSettings,
      [name]: value,
    }));

    setSaved(false);
  }

  function handleSave() {
    localStorage.setItem("finpulse-settings", JSON.stringify(settings));

    onDateFormatChange(settings.dateFormat);
    onThemeChange(settings.theme);

    setSaved(true);
  }

  function handleReset() {
    setSettings(defaultSettings);
    localStorage.removeItem("finpulse-settings");

    onDateFormatChange(defaultSettings.dateFormat);
    onThemeChange(defaultSettings.theme);

    setSaved(false);
  }

  return (
    <div className="space-y-6 p-6">
     

      {/* Business Profile */}
      <section className="card p-6">
        <div className="mb-6">
          <h2 className="heading text-lg font-semibold">Business Profile</h2>
          <p className="muted-text mt-1 text-sm">
            Manage your business information.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Business Name
            </label>
            <input
              type="text"
              name="businessName"
              value={settings.businessName}
              onChange={handleChange}
              className="input-field w-full px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="Enter business email"
              className="input-field w-full px-4 py-2.5 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Regional Preferences */}
      <section className="card p-6">
        <div className="mb-6">
          <h2 className="heading text-lg font-semibold">
            Date & Regional Preferences
          </h2>
          <p className="muted-text mt-1 text-sm">
            Customize how dates are displayed throughout your application.
          </p>
        </div>

        <div className="grid gap-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Date Format
            </label>

            <CustomSelect
              value={settings.dateFormat}
              onChange={(value) =>
                handleChange({
                  target: {
                    name: "dateFormat",
                    value,
                  },
                })
              }
              className="w-full"
              placeholder="Select date format"
              options={[
                { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="card p-6">
        <div className="mb-6">
          <h2 className="heading text-lg font-semibold">Appearance</h2>
          <p className="muted-text mt-1 text-sm">
            Choose your preferred application theme.
          </p>
        </div>

        <div className="max-w-md">
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Theme
          </label>

          <CustomSelect
            value={settings.theme}
            onChange={(value) =>
              handleChange({
                target: {
                  name: "theme",
                  value,
                },
              })
            }
            className="w-full"
            placeholder="Select theme"
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
          />
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={handleReset}
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Reset Settings
        </button>

        <div className="flex items-center gap-4">
          {saved && (
            <p className="text-sm font-medium text-green-600 dark:text-green-400">
              Settings saved successfully!
            </p>
          )}

          <button
            onClick={handleSave}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
