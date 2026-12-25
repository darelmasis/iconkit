import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExclamationSquareIconLight as ExclamationSquareIconLightClassic, ExclamationSquareIconRegular as ExclamationSquareIconRegularClassic, ExclamationSquareIconSolid as ExclamationSquareIconSolidClassic, ExclamationSquareIconThin as ExclamationSquareIconThinClassic } from "../static/classic/e.js";
import { ExclamationSquareIconDefault as ExclamationSquareIconDefaultDuotone, ExclamationSquareIconLight as ExclamationSquareIconLightDuotone, ExclamationSquareIconRegular as ExclamationSquareIconRegularDuotone, ExclamationSquareIconThin as ExclamationSquareIconThinDuotone } from "../static/duotone/e.js";
import { ExclamationSquareIconLight as ExclamationSquareIconLightSharp, ExclamationSquareIconRegular as ExclamationSquareIconRegularSharp, ExclamationSquareIconSolid as ExclamationSquareIconSolidSharp, ExclamationSquareIconThin as ExclamationSquareIconThinSharp } from "../static/sharp/e.js";
import { ExclamationSquareIconLight as ExclamationSquareIconLightSharpDuotone, ExclamationSquareIconRegular as ExclamationSquareIconRegularSharpDuotone, ExclamationSquareIconSolid as ExclamationSquareIconSolidSharpDuotone, ExclamationSquareIconThin as ExclamationSquareIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExclamationSquareIconLightClassic,
    "regular": ExclamationSquareIconRegularClassic,
    "solid": ExclamationSquareIconSolidClassic,
    "thin": ExclamationSquareIconThinClassic,
  },
  "duotone": {
    "default": ExclamationSquareIconDefaultDuotone,
    "light": ExclamationSquareIconLightDuotone,
    "regular": ExclamationSquareIconRegularDuotone,
    "thin": ExclamationSquareIconThinDuotone,
  },
  "sharp": {
    "light": ExclamationSquareIconLightSharp,
    "regular": ExclamationSquareIconRegularSharp,
    "solid": ExclamationSquareIconSolidSharp,
    "thin": ExclamationSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExclamationSquareIconLightSharpDuotone,
    "regular": ExclamationSquareIconRegularSharpDuotone,
    "solid": ExclamationSquareIconSolidSharpDuotone,
    "thin": ExclamationSquareIconThinSharpDuotone,
  },
};

export const ExclamationSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
