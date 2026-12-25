import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlusSquareIconLight as PlusSquareIconLightClassic, PlusSquareIconRegular as PlusSquareIconRegularClassic, PlusSquareIconSolid as PlusSquareIconSolidClassic, PlusSquareIconThin as PlusSquareIconThinClassic } from "../static/classic/p.js";
import { PlusSquareIconDefault as PlusSquareIconDefaultDuotone, PlusSquareIconLight as PlusSquareIconLightDuotone, PlusSquareIconRegular as PlusSquareIconRegularDuotone, PlusSquareIconThin as PlusSquareIconThinDuotone } from "../static/duotone/p.js";
import { PlusSquareIconLight as PlusSquareIconLightSharp, PlusSquareIconRegular as PlusSquareIconRegularSharp, PlusSquareIconSolid as PlusSquareIconSolidSharp, PlusSquareIconThin as PlusSquareIconThinSharp } from "../static/sharp/p.js";
import { PlusSquareIconLight as PlusSquareIconLightSharpDuotone, PlusSquareIconRegular as PlusSquareIconRegularSharpDuotone, PlusSquareIconSolid as PlusSquareIconSolidSharpDuotone, PlusSquareIconThin as PlusSquareIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlusSquareIconLightClassic,
    "regular": PlusSquareIconRegularClassic,
    "solid": PlusSquareIconSolidClassic,
    "thin": PlusSquareIconThinClassic,
  },
  "duotone": {
    "default": PlusSquareIconDefaultDuotone,
    "light": PlusSquareIconLightDuotone,
    "regular": PlusSquareIconRegularDuotone,
    "thin": PlusSquareIconThinDuotone,
  },
  "sharp": {
    "light": PlusSquareIconLightSharp,
    "regular": PlusSquareIconRegularSharp,
    "solid": PlusSquareIconSolidSharp,
    "thin": PlusSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlusSquareIconLightSharpDuotone,
    "regular": PlusSquareIconRegularSharpDuotone,
    "solid": PlusSquareIconSolidSharpDuotone,
    "thin": PlusSquareIconThinSharpDuotone,
  },
};

export const PlusSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
