import React from "react";

import MapSettings from "components/Account/MapSettings";
import AlertSettings from "components/Account/AlertSettings";

export default function Preferences() {
  return (
    <>
      <MapSettings />

      <AlertSettings />
    </>
  );
}

Preferences.displayName = "Preferences";
