import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftLongIconLight as ArrowLeftLongIconLightClassic, ArrowLeftLongIconRegular as ArrowLeftLongIconRegularClassic, ArrowLeftLongIconSolid as ArrowLeftLongIconSolidClassic, ArrowLeftLongIconThin as ArrowLeftLongIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftLongIconDefault as ArrowLeftLongIconDefaultDuotone, ArrowLeftLongIconLight as ArrowLeftLongIconLightDuotone, ArrowLeftLongIconRegular as ArrowLeftLongIconRegularDuotone, ArrowLeftLongIconThin as ArrowLeftLongIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftLongIconLight as ArrowLeftLongIconLightSharp, ArrowLeftLongIconRegular as ArrowLeftLongIconRegularSharp, ArrowLeftLongIconSolid as ArrowLeftLongIconSolidSharp, ArrowLeftLongIconThin as ArrowLeftLongIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftLongIconLight as ArrowLeftLongIconLightSharpDuotone, ArrowLeftLongIconRegular as ArrowLeftLongIconRegularSharpDuotone, ArrowLeftLongIconSolid as ArrowLeftLongIconSolidSharpDuotone, ArrowLeftLongIconThin as ArrowLeftLongIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftLongIconLightClassic,
    "regular": ArrowLeftLongIconRegularClassic,
    "solid": ArrowLeftLongIconSolidClassic,
    "thin": ArrowLeftLongIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftLongIconDefaultDuotone,
    "light": ArrowLeftLongIconLightDuotone,
    "regular": ArrowLeftLongIconRegularDuotone,
    "thin": ArrowLeftLongIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftLongIconLightSharp,
    "regular": ArrowLeftLongIconRegularSharp,
    "solid": ArrowLeftLongIconSolidSharp,
    "thin": ArrowLeftLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftLongIconLightSharpDuotone,
    "regular": ArrowLeftLongIconRegularSharpDuotone,
    "solid": ArrowLeftLongIconSolidSharpDuotone,
    "thin": ArrowLeftLongIconThinSharpDuotone,
  },
};

export const ArrowLeftLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
