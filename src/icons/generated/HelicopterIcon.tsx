import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HelicopterIconLight as HelicopterIconLightClassic, HelicopterIconRegular as HelicopterIconRegularClassic, HelicopterIconSolid as HelicopterIconSolidClassic, HelicopterIconThin as HelicopterIconThinClassic } from "../static/classic/h.js";
import { HelicopterIconDefault as HelicopterIconDefaultDuotone, HelicopterIconLight as HelicopterIconLightDuotone, HelicopterIconRegular as HelicopterIconRegularDuotone, HelicopterIconThin as HelicopterIconThinDuotone } from "../static/duotone/h.js";
import { HelicopterIconLight as HelicopterIconLightSharp, HelicopterIconRegular as HelicopterIconRegularSharp, HelicopterIconSolid as HelicopterIconSolidSharp, HelicopterIconThin as HelicopterIconThinSharp } from "../static/sharp/h.js";
import { HelicopterIconLight as HelicopterIconLightSharpDuotone, HelicopterIconRegular as HelicopterIconRegularSharpDuotone, HelicopterIconSolid as HelicopterIconSolidSharpDuotone, HelicopterIconThin as HelicopterIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HelicopterIconLightClassic,
    "regular": HelicopterIconRegularClassic,
    "solid": HelicopterIconSolidClassic,
    "thin": HelicopterIconThinClassic,
  },
  "duotone": {
    "default": HelicopterIconDefaultDuotone,
    "light": HelicopterIconLightDuotone,
    "regular": HelicopterIconRegularDuotone,
    "thin": HelicopterIconThinDuotone,
  },
  "sharp": {
    "light": HelicopterIconLightSharp,
    "regular": HelicopterIconRegularSharp,
    "solid": HelicopterIconSolidSharp,
    "thin": HelicopterIconThinSharp,
  },
  "sharp-duotone": {
    "light": HelicopterIconLightSharpDuotone,
    "regular": HelicopterIconRegularSharpDuotone,
    "solid": HelicopterIconSolidSharpDuotone,
    "thin": HelicopterIconThinSharpDuotone,
  },
};

export const HelicopterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
