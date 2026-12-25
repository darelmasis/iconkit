import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InfoSquareIconLight as InfoSquareIconLightClassic, InfoSquareIconRegular as InfoSquareIconRegularClassic, InfoSquareIconSolid as InfoSquareIconSolidClassic, InfoSquareIconThin as InfoSquareIconThinClassic } from "../static/classic/i.js";
import { InfoSquareIconDefault as InfoSquareIconDefaultDuotone, InfoSquareIconLight as InfoSquareIconLightDuotone, InfoSquareIconRegular as InfoSquareIconRegularDuotone, InfoSquareIconThin as InfoSquareIconThinDuotone } from "../static/duotone/i.js";
import { InfoSquareIconLight as InfoSquareIconLightSharp, InfoSquareIconRegular as InfoSquareIconRegularSharp, InfoSquareIconSolid as InfoSquareIconSolidSharp, InfoSquareIconThin as InfoSquareIconThinSharp } from "../static/sharp/i.js";
import { InfoSquareIconLight as InfoSquareIconLightSharpDuotone, InfoSquareIconRegular as InfoSquareIconRegularSharpDuotone, InfoSquareIconSolid as InfoSquareIconSolidSharpDuotone, InfoSquareIconThin as InfoSquareIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InfoSquareIconLightClassic,
    "regular": InfoSquareIconRegularClassic,
    "solid": InfoSquareIconSolidClassic,
    "thin": InfoSquareIconThinClassic,
  },
  "duotone": {
    "default": InfoSquareIconDefaultDuotone,
    "light": InfoSquareIconLightDuotone,
    "regular": InfoSquareIconRegularDuotone,
    "thin": InfoSquareIconThinDuotone,
  },
  "sharp": {
    "light": InfoSquareIconLightSharp,
    "regular": InfoSquareIconRegularSharp,
    "solid": InfoSquareIconSolidSharp,
    "thin": InfoSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": InfoSquareIconLightSharpDuotone,
    "regular": InfoSquareIconRegularSharpDuotone,
    "solid": InfoSquareIconSolidSharpDuotone,
    "thin": InfoSquareIconThinSharpDuotone,
  },
};

export const InfoSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
