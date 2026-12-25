import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsbDriveIconLight as UsbDriveIconLightClassic, UsbDriveIconRegular as UsbDriveIconRegularClassic, UsbDriveIconSolid as UsbDriveIconSolidClassic, UsbDriveIconThin as UsbDriveIconThinClassic } from "../static/classic/u.js";
import { UsbDriveIconDefault as UsbDriveIconDefaultDuotone, UsbDriveIconLight as UsbDriveIconLightDuotone, UsbDriveIconRegular as UsbDriveIconRegularDuotone, UsbDriveIconThin as UsbDriveIconThinDuotone } from "../static/duotone/u.js";
import { UsbDriveIconLight as UsbDriveIconLightSharp, UsbDriveIconRegular as UsbDriveIconRegularSharp, UsbDriveIconSolid as UsbDriveIconSolidSharp, UsbDriveIconThin as UsbDriveIconThinSharp } from "../static/sharp/u.js";
import { UsbDriveIconLight as UsbDriveIconLightSharpDuotone, UsbDriveIconRegular as UsbDriveIconRegularSharpDuotone, UsbDriveIconSolid as UsbDriveIconSolidSharpDuotone, UsbDriveIconThin as UsbDriveIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsbDriveIconLightClassic,
    "regular": UsbDriveIconRegularClassic,
    "solid": UsbDriveIconSolidClassic,
    "thin": UsbDriveIconThinClassic,
  },
  "duotone": {
    "default": UsbDriveIconDefaultDuotone,
    "light": UsbDriveIconLightDuotone,
    "regular": UsbDriveIconRegularDuotone,
    "thin": UsbDriveIconThinDuotone,
  },
  "sharp": {
    "light": UsbDriveIconLightSharp,
    "regular": UsbDriveIconRegularSharp,
    "solid": UsbDriveIconSolidSharp,
    "thin": UsbDriveIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsbDriveIconLightSharpDuotone,
    "regular": UsbDriveIconRegularSharpDuotone,
    "solid": UsbDriveIconSolidSharpDuotone,
    "thin": UsbDriveIconThinSharpDuotone,
  },
};

export const UsbDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
