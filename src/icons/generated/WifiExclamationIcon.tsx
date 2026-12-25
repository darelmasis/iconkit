import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WifiExclamationIconLight as WifiExclamationIconLightClassic, WifiExclamationIconRegular as WifiExclamationIconRegularClassic, WifiExclamationIconSolid as WifiExclamationIconSolidClassic, WifiExclamationIconThin as WifiExclamationIconThinClassic } from "../static/classic/w.js";
import { WifiExclamationIconDefault as WifiExclamationIconDefaultDuotone, WifiExclamationIconLight as WifiExclamationIconLightDuotone, WifiExclamationIconRegular as WifiExclamationIconRegularDuotone, WifiExclamationIconThin as WifiExclamationIconThinDuotone } from "../static/duotone/w.js";
import { WifiExclamationIconLight as WifiExclamationIconLightSharp, WifiExclamationIconRegular as WifiExclamationIconRegularSharp, WifiExclamationIconSolid as WifiExclamationIconSolidSharp, WifiExclamationIconThin as WifiExclamationIconThinSharp } from "../static/sharp/w.js";
import { WifiExclamationIconLight as WifiExclamationIconLightSharpDuotone, WifiExclamationIconRegular as WifiExclamationIconRegularSharpDuotone, WifiExclamationIconSolid as WifiExclamationIconSolidSharpDuotone, WifiExclamationIconThin as WifiExclamationIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WifiExclamationIconLightClassic,
    "regular": WifiExclamationIconRegularClassic,
    "solid": WifiExclamationIconSolidClassic,
    "thin": WifiExclamationIconThinClassic,
  },
  "duotone": {
    "default": WifiExclamationIconDefaultDuotone,
    "light": WifiExclamationIconLightDuotone,
    "regular": WifiExclamationIconRegularDuotone,
    "thin": WifiExclamationIconThinDuotone,
  },
  "sharp": {
    "light": WifiExclamationIconLightSharp,
    "regular": WifiExclamationIconRegularSharp,
    "solid": WifiExclamationIconSolidSharp,
    "thin": WifiExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": WifiExclamationIconLightSharpDuotone,
    "regular": WifiExclamationIconRegularSharpDuotone,
    "solid": WifiExclamationIconSolidSharpDuotone,
    "thin": WifiExclamationIconThinSharpDuotone,
  },
};

export const WifiExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
