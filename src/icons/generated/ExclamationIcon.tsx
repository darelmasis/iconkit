import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExclamationIconLight as ExclamationIconLightClassic, ExclamationIconRegular as ExclamationIconRegularClassic, ExclamationIconSolid as ExclamationIconSolidClassic, ExclamationIconThin as ExclamationIconThinClassic } from "../static/classic/e.js";
import { ExclamationIconDefault as ExclamationIconDefaultDuotone, ExclamationIconLight as ExclamationIconLightDuotone, ExclamationIconRegular as ExclamationIconRegularDuotone, ExclamationIconThin as ExclamationIconThinDuotone } from "../static/duotone/e.js";
import { ExclamationIconLight as ExclamationIconLightSharp, ExclamationIconRegular as ExclamationIconRegularSharp, ExclamationIconSolid as ExclamationIconSolidSharp, ExclamationIconThin as ExclamationIconThinSharp } from "../static/sharp/e.js";
import { ExclamationIconLight as ExclamationIconLightSharpDuotone, ExclamationIconRegular as ExclamationIconRegularSharpDuotone, ExclamationIconSolid as ExclamationIconSolidSharpDuotone, ExclamationIconThin as ExclamationIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExclamationIconLightClassic,
    "regular": ExclamationIconRegularClassic,
    "solid": ExclamationIconSolidClassic,
    "thin": ExclamationIconThinClassic,
  },
  "duotone": {
    "default": ExclamationIconDefaultDuotone,
    "light": ExclamationIconLightDuotone,
    "regular": ExclamationIconRegularDuotone,
    "thin": ExclamationIconThinDuotone,
  },
  "sharp": {
    "light": ExclamationIconLightSharp,
    "regular": ExclamationIconRegularSharp,
    "solid": ExclamationIconSolidSharp,
    "thin": ExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExclamationIconLightSharpDuotone,
    "regular": ExclamationIconRegularSharpDuotone,
    "solid": ExclamationIconSolidSharpDuotone,
    "thin": ExclamationIconThinSharpDuotone,
  },
};

export const ExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
