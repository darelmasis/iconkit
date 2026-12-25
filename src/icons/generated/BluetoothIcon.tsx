import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BluetoothIconDefault as BluetoothIconDefaultBrands } from "../static/brands/b.js";
import { BluetoothIconLight as BluetoothIconLightClassic, BluetoothIconRegular as BluetoothIconRegularClassic, BluetoothIconSolid as BluetoothIconSolidClassic, BluetoothIconThin as BluetoothIconThinClassic } from "../static/classic/b.js";
import { BluetoothIconLight as BluetoothIconLightDuotone, BluetoothIconRegular as BluetoothIconRegularDuotone, BluetoothIconThin as BluetoothIconThinDuotone } from "../static/duotone/b.js";
import { BluetoothIconLight as BluetoothIconLightSharp, BluetoothIconRegular as BluetoothIconRegularSharp, BluetoothIconSolid as BluetoothIconSolidSharp, BluetoothIconThin as BluetoothIconThinSharp } from "../static/sharp/b.js";
import { BluetoothIconLight as BluetoothIconLightSharpDuotone, BluetoothIconRegular as BluetoothIconRegularSharpDuotone, BluetoothIconThin as BluetoothIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "brands": {
    "default": BluetoothIconDefaultBrands,
  },
  "classic": {
    "light": BluetoothIconLightClassic,
    "regular": BluetoothIconRegularClassic,
    "solid": BluetoothIconSolidClassic,
    "thin": BluetoothIconThinClassic,
  },
  "duotone": {
    "light": BluetoothIconLightDuotone,
    "regular": BluetoothIconRegularDuotone,
    "thin": BluetoothIconThinDuotone,
  },
  "sharp": {
    "light": BluetoothIconLightSharp,
    "regular": BluetoothIconRegularSharp,
    "solid": BluetoothIconSolidSharp,
    "thin": BluetoothIconThinSharp,
  },
  "sharp-duotone": {
    "light": BluetoothIconLightSharpDuotone,
    "regular": BluetoothIconRegularSharpDuotone,
    "thin": BluetoothIconThinSharpDuotone,
  },
};

export const BluetoothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
