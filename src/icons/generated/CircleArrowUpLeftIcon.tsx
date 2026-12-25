import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleArrowUpLeftIconLight as CircleArrowUpLeftIconLightClassic, CircleArrowUpLeftIconRegular as CircleArrowUpLeftIconRegularClassic, CircleArrowUpLeftIconSolid as CircleArrowUpLeftIconSolidClassic, CircleArrowUpLeftIconThin as CircleArrowUpLeftIconThinClassic } from "../static/classic/c.js";
import { CircleArrowUpLeftIconDefault as CircleArrowUpLeftIconDefaultDuotone, CircleArrowUpLeftIconLight as CircleArrowUpLeftIconLightDuotone, CircleArrowUpLeftIconRegular as CircleArrowUpLeftIconRegularDuotone, CircleArrowUpLeftIconThin as CircleArrowUpLeftIconThinDuotone } from "../static/duotone/c.js";
import { CircleArrowUpLeftIconLight as CircleArrowUpLeftIconLightSharp, CircleArrowUpLeftIconRegular as CircleArrowUpLeftIconRegularSharp, CircleArrowUpLeftIconSolid as CircleArrowUpLeftIconSolidSharp, CircleArrowUpLeftIconThin as CircleArrowUpLeftIconThinSharp } from "../static/sharp/c.js";
import { CircleArrowUpLeftIconLight as CircleArrowUpLeftIconLightSharpDuotone, CircleArrowUpLeftIconRegular as CircleArrowUpLeftIconRegularSharpDuotone, CircleArrowUpLeftIconSolid as CircleArrowUpLeftIconSolidSharpDuotone, CircleArrowUpLeftIconThin as CircleArrowUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleArrowUpLeftIconLightClassic,
    "regular": CircleArrowUpLeftIconRegularClassic,
    "solid": CircleArrowUpLeftIconSolidClassic,
    "thin": CircleArrowUpLeftIconThinClassic,
  },
  "duotone": {
    "default": CircleArrowUpLeftIconDefaultDuotone,
    "light": CircleArrowUpLeftIconLightDuotone,
    "regular": CircleArrowUpLeftIconRegularDuotone,
    "thin": CircleArrowUpLeftIconThinDuotone,
  },
  "sharp": {
    "light": CircleArrowUpLeftIconLightSharp,
    "regular": CircleArrowUpLeftIconRegularSharp,
    "solid": CircleArrowUpLeftIconSolidSharp,
    "thin": CircleArrowUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleArrowUpLeftIconLightSharpDuotone,
    "regular": CircleArrowUpLeftIconRegularSharpDuotone,
    "solid": CircleArrowUpLeftIconSolidSharpDuotone,
    "thin": CircleArrowUpLeftIconThinSharpDuotone,
  },
};

export const CircleArrowUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
