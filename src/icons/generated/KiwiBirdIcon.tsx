import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KiwiBirdIconLight as KiwiBirdIconLightClassic, KiwiBirdIconRegular as KiwiBirdIconRegularClassic, KiwiBirdIconSolid as KiwiBirdIconSolidClassic, KiwiBirdIconThin as KiwiBirdIconThinClassic } from "../static/classic/k.js";
import { KiwiBirdIconDefault as KiwiBirdIconDefaultDuotone, KiwiBirdIconLight as KiwiBirdIconLightDuotone, KiwiBirdIconRegular as KiwiBirdIconRegularDuotone, KiwiBirdIconThin as KiwiBirdIconThinDuotone } from "../static/duotone/k.js";
import { KiwiBirdIconLight as KiwiBirdIconLightSharp, KiwiBirdIconRegular as KiwiBirdIconRegularSharp, KiwiBirdIconSolid as KiwiBirdIconSolidSharp, KiwiBirdIconThin as KiwiBirdIconThinSharp } from "../static/sharp/k.js";
import { KiwiBirdIconLight as KiwiBirdIconLightSharpDuotone, KiwiBirdIconRegular as KiwiBirdIconRegularSharpDuotone, KiwiBirdIconSolid as KiwiBirdIconSolidSharpDuotone, KiwiBirdIconThin as KiwiBirdIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KiwiBirdIconLightClassic,
    "regular": KiwiBirdIconRegularClassic,
    "solid": KiwiBirdIconSolidClassic,
    "thin": KiwiBirdIconThinClassic,
  },
  "duotone": {
    "default": KiwiBirdIconDefaultDuotone,
    "light": KiwiBirdIconLightDuotone,
    "regular": KiwiBirdIconRegularDuotone,
    "thin": KiwiBirdIconThinDuotone,
  },
  "sharp": {
    "light": KiwiBirdIconLightSharp,
    "regular": KiwiBirdIconRegularSharp,
    "solid": KiwiBirdIconSolidSharp,
    "thin": KiwiBirdIconThinSharp,
  },
  "sharp-duotone": {
    "light": KiwiBirdIconLightSharpDuotone,
    "regular": KiwiBirdIconRegularSharpDuotone,
    "solid": KiwiBirdIconSolidSharpDuotone,
    "thin": KiwiBirdIconThinSharpDuotone,
  },
};

export const KiwiBirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
