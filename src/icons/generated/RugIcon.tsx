import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RugIconLight as RugIconLightClassic, RugIconRegular as RugIconRegularClassic, RugIconSolid as RugIconSolidClassic, RugIconThin as RugIconThinClassic } from "../static/classic/r.js";
import { RugIconDefault as RugIconDefaultDuotone, RugIconLight as RugIconLightDuotone, RugIconRegular as RugIconRegularDuotone, RugIconThin as RugIconThinDuotone } from "../static/duotone/r.js";
import { RugIconLight as RugIconLightSharp, RugIconRegular as RugIconRegularSharp, RugIconSolid as RugIconSolidSharp, RugIconThin as RugIconThinSharp } from "../static/sharp/r.js";
import { RugIconLight as RugIconLightSharpDuotone, RugIconRegular as RugIconRegularSharpDuotone, RugIconSolid as RugIconSolidSharpDuotone, RugIconThin as RugIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RugIconLightClassic,
    "regular": RugIconRegularClassic,
    "solid": RugIconSolidClassic,
    "thin": RugIconThinClassic,
  },
  "duotone": {
    "default": RugIconDefaultDuotone,
    "light": RugIconLightDuotone,
    "regular": RugIconRegularDuotone,
    "thin": RugIconThinDuotone,
  },
  "sharp": {
    "light": RugIconLightSharp,
    "regular": RugIconRegularSharp,
    "solid": RugIconSolidSharp,
    "thin": RugIconThinSharp,
  },
  "sharp-duotone": {
    "light": RugIconLightSharpDuotone,
    "regular": RugIconRegularSharpDuotone,
    "solid": RugIconSolidSharpDuotone,
    "thin": RugIconThinSharpDuotone,
  },
};

export const RugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
