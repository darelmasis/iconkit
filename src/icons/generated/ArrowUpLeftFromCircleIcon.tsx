import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpLeftFromCircleIconLight as ArrowUpLeftFromCircleIconLightClassic, ArrowUpLeftFromCircleIconRegular as ArrowUpLeftFromCircleIconRegularClassic, ArrowUpLeftFromCircleIconSolid as ArrowUpLeftFromCircleIconSolidClassic, ArrowUpLeftFromCircleIconThin as ArrowUpLeftFromCircleIconThinClassic } from "../static/classic/a.js";
import { ArrowUpLeftFromCircleIconDefault as ArrowUpLeftFromCircleIconDefaultDuotone, ArrowUpLeftFromCircleIconLight as ArrowUpLeftFromCircleIconLightDuotone, ArrowUpLeftFromCircleIconRegular as ArrowUpLeftFromCircleIconRegularDuotone, ArrowUpLeftFromCircleIconThin as ArrowUpLeftFromCircleIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpLeftFromCircleIconLight as ArrowUpLeftFromCircleIconLightSharp, ArrowUpLeftFromCircleIconRegular as ArrowUpLeftFromCircleIconRegularSharp, ArrowUpLeftFromCircleIconSolid as ArrowUpLeftFromCircleIconSolidSharp, ArrowUpLeftFromCircleIconThin as ArrowUpLeftFromCircleIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpLeftFromCircleIconLight as ArrowUpLeftFromCircleIconLightSharpDuotone, ArrowUpLeftFromCircleIconRegular as ArrowUpLeftFromCircleIconRegularSharpDuotone, ArrowUpLeftFromCircleIconSolid as ArrowUpLeftFromCircleIconSolidSharpDuotone, ArrowUpLeftFromCircleIconThin as ArrowUpLeftFromCircleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpLeftFromCircleIconLightClassic,
    "regular": ArrowUpLeftFromCircleIconRegularClassic,
    "solid": ArrowUpLeftFromCircleIconSolidClassic,
    "thin": ArrowUpLeftFromCircleIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpLeftFromCircleIconDefaultDuotone,
    "light": ArrowUpLeftFromCircleIconLightDuotone,
    "regular": ArrowUpLeftFromCircleIconRegularDuotone,
    "thin": ArrowUpLeftFromCircleIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpLeftFromCircleIconLightSharp,
    "regular": ArrowUpLeftFromCircleIconRegularSharp,
    "solid": ArrowUpLeftFromCircleIconSolidSharp,
    "thin": ArrowUpLeftFromCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpLeftFromCircleIconLightSharpDuotone,
    "regular": ArrowUpLeftFromCircleIconRegularSharpDuotone,
    "solid": ArrowUpLeftFromCircleIconSolidSharpDuotone,
    "thin": ArrowUpLeftFromCircleIconThinSharpDuotone,
  },
};

export const ArrowUpLeftFromCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
