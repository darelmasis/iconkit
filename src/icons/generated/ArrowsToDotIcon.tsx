import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsToDotIconLight as ArrowsToDotIconLightClassic, ArrowsToDotIconRegular as ArrowsToDotIconRegularClassic, ArrowsToDotIconSolid as ArrowsToDotIconSolidClassic, ArrowsToDotIconThin as ArrowsToDotIconThinClassic } from "../static/classic/a.js";
import { ArrowsToDotIconDefault as ArrowsToDotIconDefaultDuotone, ArrowsToDotIconLight as ArrowsToDotIconLightDuotone, ArrowsToDotIconRegular as ArrowsToDotIconRegularDuotone, ArrowsToDotIconThin as ArrowsToDotIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsToDotIconLight as ArrowsToDotIconLightSharp, ArrowsToDotIconRegular as ArrowsToDotIconRegularSharp, ArrowsToDotIconSolid as ArrowsToDotIconSolidSharp, ArrowsToDotIconThin as ArrowsToDotIconThinSharp } from "../static/sharp/a.js";
import { ArrowsToDotIconLight as ArrowsToDotIconLightSharpDuotone, ArrowsToDotIconRegular as ArrowsToDotIconRegularSharpDuotone, ArrowsToDotIconSolid as ArrowsToDotIconSolidSharpDuotone, ArrowsToDotIconThin as ArrowsToDotIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsToDotIconLightClassic,
    "regular": ArrowsToDotIconRegularClassic,
    "solid": ArrowsToDotIconSolidClassic,
    "thin": ArrowsToDotIconThinClassic,
  },
  "duotone": {
    "default": ArrowsToDotIconDefaultDuotone,
    "light": ArrowsToDotIconLightDuotone,
    "regular": ArrowsToDotIconRegularDuotone,
    "thin": ArrowsToDotIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsToDotIconLightSharp,
    "regular": ArrowsToDotIconRegularSharp,
    "solid": ArrowsToDotIconSolidSharp,
    "thin": ArrowsToDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsToDotIconLightSharpDuotone,
    "regular": ArrowsToDotIconRegularSharpDuotone,
    "solid": ArrowsToDotIconSolidSharpDuotone,
    "thin": ArrowsToDotIconThinSharpDuotone,
  },
};

export const ArrowsToDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
