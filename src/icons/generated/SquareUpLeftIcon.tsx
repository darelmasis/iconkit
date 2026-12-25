import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareUpLeftIconLight as SquareUpLeftIconLightClassic, SquareUpLeftIconRegular as SquareUpLeftIconRegularClassic, SquareUpLeftIconSolid as SquareUpLeftIconSolidClassic, SquareUpLeftIconThin as SquareUpLeftIconThinClassic } from "../static/classic/s.js";
import { SquareUpLeftIconDefault as SquareUpLeftIconDefaultDuotone, SquareUpLeftIconLight as SquareUpLeftIconLightDuotone, SquareUpLeftIconRegular as SquareUpLeftIconRegularDuotone, SquareUpLeftIconThin as SquareUpLeftIconThinDuotone } from "../static/duotone/s.js";
import { SquareUpLeftIconLight as SquareUpLeftIconLightSharp, SquareUpLeftIconRegular as SquareUpLeftIconRegularSharp, SquareUpLeftIconSolid as SquareUpLeftIconSolidSharp, SquareUpLeftIconThin as SquareUpLeftIconThinSharp } from "../static/sharp/s.js";
import { SquareUpLeftIconLight as SquareUpLeftIconLightSharpDuotone, SquareUpLeftIconRegular as SquareUpLeftIconRegularSharpDuotone, SquareUpLeftIconSolid as SquareUpLeftIconSolidSharpDuotone, SquareUpLeftIconThin as SquareUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareUpLeftIconLightClassic,
    "regular": SquareUpLeftIconRegularClassic,
    "solid": SquareUpLeftIconSolidClassic,
    "thin": SquareUpLeftIconThinClassic,
  },
  "duotone": {
    "default": SquareUpLeftIconDefaultDuotone,
    "light": SquareUpLeftIconLightDuotone,
    "regular": SquareUpLeftIconRegularDuotone,
    "thin": SquareUpLeftIconThinDuotone,
  },
  "sharp": {
    "light": SquareUpLeftIconLightSharp,
    "regular": SquareUpLeftIconRegularSharp,
    "solid": SquareUpLeftIconSolidSharp,
    "thin": SquareUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareUpLeftIconLightSharpDuotone,
    "regular": SquareUpLeftIconRegularSharpDuotone,
    "solid": SquareUpLeftIconSolidSharpDuotone,
    "thin": SquareUpLeftIconThinSharpDuotone,
  },
};

export const SquareUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
