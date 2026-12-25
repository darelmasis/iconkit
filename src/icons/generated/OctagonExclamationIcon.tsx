import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonExclamationIconLight as OctagonExclamationIconLightClassic, OctagonExclamationIconRegular as OctagonExclamationIconRegularClassic, OctagonExclamationIconSolid as OctagonExclamationIconSolidClassic, OctagonExclamationIconThin as OctagonExclamationIconThinClassic } from "../static/classic/o.js";
import { OctagonExclamationIconDefault as OctagonExclamationIconDefaultDuotone, OctagonExclamationIconLight as OctagonExclamationIconLightDuotone, OctagonExclamationIconRegular as OctagonExclamationIconRegularDuotone, OctagonExclamationIconThin as OctagonExclamationIconThinDuotone } from "../static/duotone/o.js";
import { OctagonExclamationIconLight as OctagonExclamationIconLightSharp, OctagonExclamationIconRegular as OctagonExclamationIconRegularSharp, OctagonExclamationIconSolid as OctagonExclamationIconSolidSharp, OctagonExclamationIconThin as OctagonExclamationIconThinSharp } from "../static/sharp/o.js";
import { OctagonExclamationIconLight as OctagonExclamationIconLightSharpDuotone, OctagonExclamationIconRegular as OctagonExclamationIconRegularSharpDuotone, OctagonExclamationIconSolid as OctagonExclamationIconSolidSharpDuotone, OctagonExclamationIconThin as OctagonExclamationIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonExclamationIconLightClassic,
    "regular": OctagonExclamationIconRegularClassic,
    "solid": OctagonExclamationIconSolidClassic,
    "thin": OctagonExclamationIconThinClassic,
  },
  "duotone": {
    "default": OctagonExclamationIconDefaultDuotone,
    "light": OctagonExclamationIconLightDuotone,
    "regular": OctagonExclamationIconRegularDuotone,
    "thin": OctagonExclamationIconThinDuotone,
  },
  "sharp": {
    "light": OctagonExclamationIconLightSharp,
    "regular": OctagonExclamationIconRegularSharp,
    "solid": OctagonExclamationIconSolidSharp,
    "thin": OctagonExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonExclamationIconLightSharpDuotone,
    "regular": OctagonExclamationIconRegularSharpDuotone,
    "solid": OctagonExclamationIconSolidSharpDuotone,
    "thin": OctagonExclamationIconThinSharpDuotone,
  },
};

export const OctagonExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
