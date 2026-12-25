import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownLongIconLight as ArrowDownLongIconLightClassic, ArrowDownLongIconRegular as ArrowDownLongIconRegularClassic, ArrowDownLongIconSolid as ArrowDownLongIconSolidClassic, ArrowDownLongIconThin as ArrowDownLongIconThinClassic } from "../static/classic/a.js";
import { ArrowDownLongIconDefault as ArrowDownLongIconDefaultDuotone, ArrowDownLongIconLight as ArrowDownLongIconLightDuotone, ArrowDownLongIconRegular as ArrowDownLongIconRegularDuotone, ArrowDownLongIconThin as ArrowDownLongIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownLongIconLight as ArrowDownLongIconLightSharp, ArrowDownLongIconRegular as ArrowDownLongIconRegularSharp, ArrowDownLongIconSolid as ArrowDownLongIconSolidSharp, ArrowDownLongIconThin as ArrowDownLongIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownLongIconLight as ArrowDownLongIconLightSharpDuotone, ArrowDownLongIconRegular as ArrowDownLongIconRegularSharpDuotone, ArrowDownLongIconSolid as ArrowDownLongIconSolidSharpDuotone, ArrowDownLongIconThin as ArrowDownLongIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownLongIconLightClassic,
    "regular": ArrowDownLongIconRegularClassic,
    "solid": ArrowDownLongIconSolidClassic,
    "thin": ArrowDownLongIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownLongIconDefaultDuotone,
    "light": ArrowDownLongIconLightDuotone,
    "regular": ArrowDownLongIconRegularDuotone,
    "thin": ArrowDownLongIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownLongIconLightSharp,
    "regular": ArrowDownLongIconRegularSharp,
    "solid": ArrowDownLongIconSolidSharp,
    "thin": ArrowDownLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownLongIconLightSharpDuotone,
    "regular": ArrowDownLongIconRegularSharpDuotone,
    "solid": ArrowDownLongIconSolidSharpDuotone,
    "thin": ArrowDownLongIconThinSharpDuotone,
  },
};

export const ArrowDownLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
