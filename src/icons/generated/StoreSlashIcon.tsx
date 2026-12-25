import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StoreSlashIconLight as StoreSlashIconLightClassic, StoreSlashIconRegular as StoreSlashIconRegularClassic, StoreSlashIconSolid as StoreSlashIconSolidClassic, StoreSlashIconThin as StoreSlashIconThinClassic } from "../static/classic/s.js";
import { StoreSlashIconDefault as StoreSlashIconDefaultDuotone, StoreSlashIconLight as StoreSlashIconLightDuotone, StoreSlashIconRegular as StoreSlashIconRegularDuotone, StoreSlashIconThin as StoreSlashIconThinDuotone } from "../static/duotone/s.js";
import { StoreSlashIconLight as StoreSlashIconLightSharp, StoreSlashIconRegular as StoreSlashIconRegularSharp, StoreSlashIconSolid as StoreSlashIconSolidSharp, StoreSlashIconThin as StoreSlashIconThinSharp } from "../static/sharp/s.js";
import { StoreSlashIconLight as StoreSlashIconLightSharpDuotone, StoreSlashIconRegular as StoreSlashIconRegularSharpDuotone, StoreSlashIconSolid as StoreSlashIconSolidSharpDuotone, StoreSlashIconThin as StoreSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StoreSlashIconLightClassic,
    "regular": StoreSlashIconRegularClassic,
    "solid": StoreSlashIconSolidClassic,
    "thin": StoreSlashIconThinClassic,
  },
  "duotone": {
    "default": StoreSlashIconDefaultDuotone,
    "light": StoreSlashIconLightDuotone,
    "regular": StoreSlashIconRegularDuotone,
    "thin": StoreSlashIconThinDuotone,
  },
  "sharp": {
    "light": StoreSlashIconLightSharp,
    "regular": StoreSlashIconRegularSharp,
    "solid": StoreSlashIconSolidSharp,
    "thin": StoreSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": StoreSlashIconLightSharpDuotone,
    "regular": StoreSlashIconRegularSharpDuotone,
    "solid": StoreSlashIconSolidSharpDuotone,
    "thin": StoreSlashIconThinSharpDuotone,
  },
};

export const StoreSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
