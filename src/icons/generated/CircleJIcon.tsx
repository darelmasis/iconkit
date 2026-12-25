import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleJIconLight as CircleJIconLightClassic, CircleJIconRegular as CircleJIconRegularClassic, CircleJIconSolid as CircleJIconSolidClassic, CircleJIconThin as CircleJIconThinClassic } from "../static/classic/c.js";
import { CircleJIconDefault as CircleJIconDefaultDuotone, CircleJIconLight as CircleJIconLightDuotone, CircleJIconRegular as CircleJIconRegularDuotone, CircleJIconThin as CircleJIconThinDuotone } from "../static/duotone/c.js";
import { CircleJIconLight as CircleJIconLightSharp, CircleJIconRegular as CircleJIconRegularSharp, CircleJIconSolid as CircleJIconSolidSharp, CircleJIconThin as CircleJIconThinSharp } from "../static/sharp/c.js";
import { CircleJIconLight as CircleJIconLightSharpDuotone, CircleJIconRegular as CircleJIconRegularSharpDuotone, CircleJIconSolid as CircleJIconSolidSharpDuotone, CircleJIconThin as CircleJIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleJIconLightClassic,
    "regular": CircleJIconRegularClassic,
    "solid": CircleJIconSolidClassic,
    "thin": CircleJIconThinClassic,
  },
  "duotone": {
    "default": CircleJIconDefaultDuotone,
    "light": CircleJIconLightDuotone,
    "regular": CircleJIconRegularDuotone,
    "thin": CircleJIconThinDuotone,
  },
  "sharp": {
    "light": CircleJIconLightSharp,
    "regular": CircleJIconRegularSharp,
    "solid": CircleJIconSolidSharp,
    "thin": CircleJIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleJIconLightSharpDuotone,
    "regular": CircleJIconRegularSharpDuotone,
    "solid": CircleJIconSolidSharpDuotone,
    "thin": CircleJIconThinSharpDuotone,
  },
};

export const CircleJIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
