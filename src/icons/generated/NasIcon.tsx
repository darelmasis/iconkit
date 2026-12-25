import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NasIconLight as NasIconLightClassic, NasIconRegular as NasIconRegularClassic, NasIconSolid as NasIconSolidClassic, NasIconThin as NasIconThinClassic } from "../static/classic/n.js";
import { NasIconDefault as NasIconDefaultDuotone, NasIconLight as NasIconLightDuotone, NasIconRegular as NasIconRegularDuotone, NasIconThin as NasIconThinDuotone } from "../static/duotone/n.js";
import { NasIconLight as NasIconLightSharp, NasIconRegular as NasIconRegularSharp, NasIconSolid as NasIconSolidSharp, NasIconThin as NasIconThinSharp } from "../static/sharp/n.js";
import { NasIconLight as NasIconLightSharpDuotone, NasIconRegular as NasIconRegularSharpDuotone, NasIconSolid as NasIconSolidSharpDuotone, NasIconThin as NasIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NasIconLightClassic,
    "regular": NasIconRegularClassic,
    "solid": NasIconSolidClassic,
    "thin": NasIconThinClassic,
  },
  "duotone": {
    "default": NasIconDefaultDuotone,
    "light": NasIconLightDuotone,
    "regular": NasIconRegularDuotone,
    "thin": NasIconThinDuotone,
  },
  "sharp": {
    "light": NasIconLightSharp,
    "regular": NasIconRegularSharp,
    "solid": NasIconSolidSharp,
    "thin": NasIconThinSharp,
  },
  "sharp-duotone": {
    "light": NasIconLightSharpDuotone,
    "regular": NasIconRegularSharpDuotone,
    "solid": NasIconSolidSharpDuotone,
    "thin": NasIconThinSharpDuotone,
  },
};

export const NasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
