import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownLeftIconLight as ArrowDownLeftIconLightClassic, ArrowDownLeftIconRegular as ArrowDownLeftIconRegularClassic, ArrowDownLeftIconSolid as ArrowDownLeftIconSolidClassic, ArrowDownLeftIconThin as ArrowDownLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowDownLeftIconDefault as ArrowDownLeftIconDefaultDuotone, ArrowDownLeftIconLight as ArrowDownLeftIconLightDuotone, ArrowDownLeftIconRegular as ArrowDownLeftIconRegularDuotone, ArrowDownLeftIconThin as ArrowDownLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownLeftIconLight as ArrowDownLeftIconLightSharp, ArrowDownLeftIconRegular as ArrowDownLeftIconRegularSharp, ArrowDownLeftIconSolid as ArrowDownLeftIconSolidSharp, ArrowDownLeftIconThin as ArrowDownLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownLeftIconLight as ArrowDownLeftIconLightSharpDuotone, ArrowDownLeftIconRegular as ArrowDownLeftIconRegularSharpDuotone, ArrowDownLeftIconSolid as ArrowDownLeftIconSolidSharpDuotone, ArrowDownLeftIconThin as ArrowDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownLeftIconLightClassic,
    "regular": ArrowDownLeftIconRegularClassic,
    "solid": ArrowDownLeftIconSolidClassic,
    "thin": ArrowDownLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownLeftIconDefaultDuotone,
    "light": ArrowDownLeftIconLightDuotone,
    "regular": ArrowDownLeftIconRegularDuotone,
    "thin": ArrowDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownLeftIconLightSharp,
    "regular": ArrowDownLeftIconRegularSharp,
    "solid": ArrowDownLeftIconSolidSharp,
    "thin": ArrowDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownLeftIconLightSharpDuotone,
    "regular": ArrowDownLeftIconRegularSharpDuotone,
    "solid": ArrowDownLeftIconSolidSharpDuotone,
    "thin": ArrowDownLeftIconThinSharpDuotone,
  },
};

export const ArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
