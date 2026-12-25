import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NoseIconLight as NoseIconLightClassic, NoseIconRegular as NoseIconRegularClassic, NoseIconSolid as NoseIconSolidClassic, NoseIconThin as NoseIconThinClassic } from "../static/classic/n.js";
import { NoseIconDefault as NoseIconDefaultDuotone, NoseIconLight as NoseIconLightDuotone, NoseIconRegular as NoseIconRegularDuotone, NoseIconThin as NoseIconThinDuotone } from "../static/duotone/n.js";
import { NoseIconLight as NoseIconLightSharp, NoseIconRegular as NoseIconRegularSharp, NoseIconSolid as NoseIconSolidSharp, NoseIconThin as NoseIconThinSharp } from "../static/sharp/n.js";
import { NoseIconLight as NoseIconLightSharpDuotone, NoseIconRegular as NoseIconRegularSharpDuotone, NoseIconSolid as NoseIconSolidSharpDuotone, NoseIconThin as NoseIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NoseIconLightClassic,
    "regular": NoseIconRegularClassic,
    "solid": NoseIconSolidClassic,
    "thin": NoseIconThinClassic,
  },
  "duotone": {
    "default": NoseIconDefaultDuotone,
    "light": NoseIconLightDuotone,
    "regular": NoseIconRegularDuotone,
    "thin": NoseIconThinDuotone,
  },
  "sharp": {
    "light": NoseIconLightSharp,
    "regular": NoseIconRegularSharp,
    "solid": NoseIconSolidSharp,
    "thin": NoseIconThinSharp,
  },
  "sharp-duotone": {
    "light": NoseIconLightSharpDuotone,
    "regular": NoseIconRegularSharpDuotone,
    "solid": NoseIconSolidSharpDuotone,
    "thin": NoseIconThinSharpDuotone,
  },
};

export const NoseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
