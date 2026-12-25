import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DoNotEnterIconLight as DoNotEnterIconLightClassic, DoNotEnterIconRegular as DoNotEnterIconRegularClassic, DoNotEnterIconSolid as DoNotEnterIconSolidClassic, DoNotEnterIconThin as DoNotEnterIconThinClassic } from "../static/classic/d.js";
import { DoNotEnterIconDefault as DoNotEnterIconDefaultDuotone, DoNotEnterIconLight as DoNotEnterIconLightDuotone, DoNotEnterIconRegular as DoNotEnterIconRegularDuotone, DoNotEnterIconThin as DoNotEnterIconThinDuotone } from "../static/duotone/d.js";
import { DoNotEnterIconLight as DoNotEnterIconLightSharp, DoNotEnterIconRegular as DoNotEnterIconRegularSharp, DoNotEnterIconSolid as DoNotEnterIconSolidSharp, DoNotEnterIconThin as DoNotEnterIconThinSharp } from "../static/sharp/d.js";
import { DoNotEnterIconLight as DoNotEnterIconLightSharpDuotone, DoNotEnterIconRegular as DoNotEnterIconRegularSharpDuotone, DoNotEnterIconSolid as DoNotEnterIconSolidSharpDuotone, DoNotEnterIconThin as DoNotEnterIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DoNotEnterIconLightClassic,
    "regular": DoNotEnterIconRegularClassic,
    "solid": DoNotEnterIconSolidClassic,
    "thin": DoNotEnterIconThinClassic,
  },
  "duotone": {
    "default": DoNotEnterIconDefaultDuotone,
    "light": DoNotEnterIconLightDuotone,
    "regular": DoNotEnterIconRegularDuotone,
    "thin": DoNotEnterIconThinDuotone,
  },
  "sharp": {
    "light": DoNotEnterIconLightSharp,
    "regular": DoNotEnterIconRegularSharp,
    "solid": DoNotEnterIconSolidSharp,
    "thin": DoNotEnterIconThinSharp,
  },
  "sharp-duotone": {
    "light": DoNotEnterIconLightSharpDuotone,
    "regular": DoNotEnterIconRegularSharpDuotone,
    "solid": DoNotEnterIconSolidSharpDuotone,
    "thin": DoNotEnterIconThinSharpDuotone,
  },
};

export const DoNotEnterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
