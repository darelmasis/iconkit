import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurritoIconLight as BurritoIconLightClassic, BurritoIconRegular as BurritoIconRegularClassic, BurritoIconSolid as BurritoIconSolidClassic, BurritoIconThin as BurritoIconThinClassic } from "../static/classic/b.js";
import { BurritoIconDefault as BurritoIconDefaultDuotone, BurritoIconLight as BurritoIconLightDuotone, BurritoIconRegular as BurritoIconRegularDuotone, BurritoIconThin as BurritoIconThinDuotone } from "../static/duotone/b.js";
import { BurritoIconLight as BurritoIconLightSharp, BurritoIconRegular as BurritoIconRegularSharp, BurritoIconSolid as BurritoIconSolidSharp, BurritoIconThin as BurritoIconThinSharp } from "../static/sharp/b.js";
import { BurritoIconLight as BurritoIconLightSharpDuotone, BurritoIconRegular as BurritoIconRegularSharpDuotone, BurritoIconSolid as BurritoIconSolidSharpDuotone, BurritoIconThin as BurritoIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurritoIconLightClassic,
    "regular": BurritoIconRegularClassic,
    "solid": BurritoIconSolidClassic,
    "thin": BurritoIconThinClassic,
  },
  "duotone": {
    "default": BurritoIconDefaultDuotone,
    "light": BurritoIconLightDuotone,
    "regular": BurritoIconRegularDuotone,
    "thin": BurritoIconThinDuotone,
  },
  "sharp": {
    "light": BurritoIconLightSharp,
    "regular": BurritoIconRegularSharp,
    "solid": BurritoIconSolidSharp,
    "thin": BurritoIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurritoIconLightSharpDuotone,
    "regular": BurritoIconRegularSharpDuotone,
    "solid": BurritoIconSolidSharpDuotone,
    "thin": BurritoIconThinSharpDuotone,
  },
};

export const BurritoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
