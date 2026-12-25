import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonCheckIconLight as OctagonCheckIconLightClassic, OctagonCheckIconRegular as OctagonCheckIconRegularClassic, OctagonCheckIconSolid as OctagonCheckIconSolidClassic, OctagonCheckIconThin as OctagonCheckIconThinClassic } from "../static/classic/o.js";
import { OctagonCheckIconDefault as OctagonCheckIconDefaultDuotone, OctagonCheckIconLight as OctagonCheckIconLightDuotone, OctagonCheckIconRegular as OctagonCheckIconRegularDuotone, OctagonCheckIconThin as OctagonCheckIconThinDuotone } from "../static/duotone/o.js";
import { OctagonCheckIconLight as OctagonCheckIconLightSharp, OctagonCheckIconRegular as OctagonCheckIconRegularSharp, OctagonCheckIconSolid as OctagonCheckIconSolidSharp, OctagonCheckIconThin as OctagonCheckIconThinSharp } from "../static/sharp/o.js";
import { OctagonCheckIconLight as OctagonCheckIconLightSharpDuotone, OctagonCheckIconRegular as OctagonCheckIconRegularSharpDuotone, OctagonCheckIconSolid as OctagonCheckIconSolidSharpDuotone, OctagonCheckIconThin as OctagonCheckIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonCheckIconLightClassic,
    "regular": OctagonCheckIconRegularClassic,
    "solid": OctagonCheckIconSolidClassic,
    "thin": OctagonCheckIconThinClassic,
  },
  "duotone": {
    "default": OctagonCheckIconDefaultDuotone,
    "light": OctagonCheckIconLightDuotone,
    "regular": OctagonCheckIconRegularDuotone,
    "thin": OctagonCheckIconThinDuotone,
  },
  "sharp": {
    "light": OctagonCheckIconLightSharp,
    "regular": OctagonCheckIconRegularSharp,
    "solid": OctagonCheckIconSolidSharp,
    "thin": OctagonCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonCheckIconLightSharpDuotone,
    "regular": OctagonCheckIconRegularSharpDuotone,
    "solid": OctagonCheckIconSolidSharpDuotone,
    "thin": OctagonCheckIconThinSharpDuotone,
  },
};

export const OctagonCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
