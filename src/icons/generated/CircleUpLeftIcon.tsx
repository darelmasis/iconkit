import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUpLeftIconLight as CircleUpLeftIconLightClassic, CircleUpLeftIconRegular as CircleUpLeftIconRegularClassic, CircleUpLeftIconSolid as CircleUpLeftIconSolidClassic, CircleUpLeftIconThin as CircleUpLeftIconThinClassic } from "../static/classic/c.js";
import { CircleUpLeftIconDefault as CircleUpLeftIconDefaultDuotone, CircleUpLeftIconLight as CircleUpLeftIconLightDuotone, CircleUpLeftIconRegular as CircleUpLeftIconRegularDuotone, CircleUpLeftIconThin as CircleUpLeftIconThinDuotone } from "../static/duotone/c.js";
import { CircleUpLeftIconLight as CircleUpLeftIconLightSharp, CircleUpLeftIconRegular as CircleUpLeftIconRegularSharp, CircleUpLeftIconSolid as CircleUpLeftIconSolidSharp, CircleUpLeftIconThin as CircleUpLeftIconThinSharp } from "../static/sharp/c.js";
import { CircleUpLeftIconLight as CircleUpLeftIconLightSharpDuotone, CircleUpLeftIconRegular as CircleUpLeftIconRegularSharpDuotone, CircleUpLeftIconSolid as CircleUpLeftIconSolidSharpDuotone, CircleUpLeftIconThin as CircleUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUpLeftIconLightClassic,
    "regular": CircleUpLeftIconRegularClassic,
    "solid": CircleUpLeftIconSolidClassic,
    "thin": CircleUpLeftIconThinClassic,
  },
  "duotone": {
    "default": CircleUpLeftIconDefaultDuotone,
    "light": CircleUpLeftIconLightDuotone,
    "regular": CircleUpLeftIconRegularDuotone,
    "thin": CircleUpLeftIconThinDuotone,
  },
  "sharp": {
    "light": CircleUpLeftIconLightSharp,
    "regular": CircleUpLeftIconRegularSharp,
    "solid": CircleUpLeftIconSolidSharp,
    "thin": CircleUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUpLeftIconLightSharpDuotone,
    "regular": CircleUpLeftIconRegularSharpDuotone,
    "solid": CircleUpLeftIconSolidSharpDuotone,
    "thin": CircleUpLeftIconThinSharpDuotone,
  },
};

export const CircleUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
