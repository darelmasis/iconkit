import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinaryIconLight as BinaryIconLightClassic, BinaryIconRegular as BinaryIconRegularClassic, BinaryIconSolid as BinaryIconSolidClassic, BinaryIconThin as BinaryIconThinClassic } from "../static/classic/b.js";
import { BinaryIconDefault as BinaryIconDefaultDuotone, BinaryIconLight as BinaryIconLightDuotone, BinaryIconRegular as BinaryIconRegularDuotone, BinaryIconThin as BinaryIconThinDuotone } from "../static/duotone/b.js";
import { BinaryIconLight as BinaryIconLightSharp, BinaryIconRegular as BinaryIconRegularSharp, BinaryIconSolid as BinaryIconSolidSharp, BinaryIconThin as BinaryIconThinSharp } from "../static/sharp/b.js";
import { BinaryIconLight as BinaryIconLightSharpDuotone, BinaryIconRegular as BinaryIconRegularSharpDuotone, BinaryIconSolid as BinaryIconSolidSharpDuotone, BinaryIconThin as BinaryIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinaryIconLightClassic,
    "regular": BinaryIconRegularClassic,
    "solid": BinaryIconSolidClassic,
    "thin": BinaryIconThinClassic,
  },
  "duotone": {
    "default": BinaryIconDefaultDuotone,
    "light": BinaryIconLightDuotone,
    "regular": BinaryIconRegularDuotone,
    "thin": BinaryIconThinDuotone,
  },
  "sharp": {
    "light": BinaryIconLightSharp,
    "regular": BinaryIconRegularSharp,
    "solid": BinaryIconSolidSharp,
    "thin": BinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinaryIconLightSharpDuotone,
    "regular": BinaryIconRegularSharpDuotone,
    "solid": BinaryIconSolidSharpDuotone,
    "thin": BinaryIconThinSharpDuotone,
  },
};

export const BinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
