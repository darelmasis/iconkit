import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EurozoneSignIconLight as EurozoneSignIconLightClassic, EurozoneSignIconRegular as EurozoneSignIconRegularClassic, EurozoneSignIconSolid as EurozoneSignIconSolidClassic, EurozoneSignIconThin as EurozoneSignIconThinClassic } from "../static/classic/e.js";
import { EurozoneSignIconDefault as EurozoneSignIconDefaultDuotone, EurozoneSignIconLight as EurozoneSignIconLightDuotone, EurozoneSignIconRegular as EurozoneSignIconRegularDuotone, EurozoneSignIconThin as EurozoneSignIconThinDuotone } from "../static/duotone/e.js";
import { EurozoneSignIconLight as EurozoneSignIconLightSharp, EurozoneSignIconRegular as EurozoneSignIconRegularSharp, EurozoneSignIconSolid as EurozoneSignIconSolidSharp, EurozoneSignIconThin as EurozoneSignIconThinSharp } from "../static/sharp/e.js";
import { EurozoneSignIconLight as EurozoneSignIconLightSharpDuotone, EurozoneSignIconRegular as EurozoneSignIconRegularSharpDuotone, EurozoneSignIconSolid as EurozoneSignIconSolidSharpDuotone, EurozoneSignIconThin as EurozoneSignIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EurozoneSignIconLightClassic,
    "regular": EurozoneSignIconRegularClassic,
    "solid": EurozoneSignIconSolidClassic,
    "thin": EurozoneSignIconThinClassic,
  },
  "duotone": {
    "default": EurozoneSignIconDefaultDuotone,
    "light": EurozoneSignIconLightDuotone,
    "regular": EurozoneSignIconRegularDuotone,
    "thin": EurozoneSignIconThinDuotone,
  },
  "sharp": {
    "light": EurozoneSignIconLightSharp,
    "regular": EurozoneSignIconRegularSharp,
    "solid": EurozoneSignIconSolidSharp,
    "thin": EurozoneSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": EurozoneSignIconLightSharpDuotone,
    "regular": EurozoneSignIconRegularSharpDuotone,
    "solid": EurozoneSignIconSolidSharpDuotone,
    "thin": EurozoneSignIconThinSharpDuotone,
  },
};

export const EurozoneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
