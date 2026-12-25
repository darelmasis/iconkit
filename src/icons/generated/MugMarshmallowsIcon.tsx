import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MugMarshmallowsIconLight as MugMarshmallowsIconLightClassic, MugMarshmallowsIconRegular as MugMarshmallowsIconRegularClassic, MugMarshmallowsIconSolid as MugMarshmallowsIconSolidClassic, MugMarshmallowsIconThin as MugMarshmallowsIconThinClassic } from "../static/classic/m.js";
import { MugMarshmallowsIconDefault as MugMarshmallowsIconDefaultDuotone, MugMarshmallowsIconLight as MugMarshmallowsIconLightDuotone, MugMarshmallowsIconRegular as MugMarshmallowsIconRegularDuotone, MugMarshmallowsIconThin as MugMarshmallowsIconThinDuotone } from "../static/duotone/m.js";
import { MugMarshmallowsIconLight as MugMarshmallowsIconLightSharp, MugMarshmallowsIconRegular as MugMarshmallowsIconRegularSharp, MugMarshmallowsIconSolid as MugMarshmallowsIconSolidSharp, MugMarshmallowsIconThin as MugMarshmallowsIconThinSharp } from "../static/sharp/m.js";
import { MugMarshmallowsIconLight as MugMarshmallowsIconLightSharpDuotone, MugMarshmallowsIconRegular as MugMarshmallowsIconRegularSharpDuotone, MugMarshmallowsIconSolid as MugMarshmallowsIconSolidSharpDuotone, MugMarshmallowsIconThin as MugMarshmallowsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MugMarshmallowsIconLightClassic,
    "regular": MugMarshmallowsIconRegularClassic,
    "solid": MugMarshmallowsIconSolidClassic,
    "thin": MugMarshmallowsIconThinClassic,
  },
  "duotone": {
    "default": MugMarshmallowsIconDefaultDuotone,
    "light": MugMarshmallowsIconLightDuotone,
    "regular": MugMarshmallowsIconRegularDuotone,
    "thin": MugMarshmallowsIconThinDuotone,
  },
  "sharp": {
    "light": MugMarshmallowsIconLightSharp,
    "regular": MugMarshmallowsIconRegularSharp,
    "solid": MugMarshmallowsIconSolidSharp,
    "thin": MugMarshmallowsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MugMarshmallowsIconLightSharpDuotone,
    "regular": MugMarshmallowsIconRegularSharpDuotone,
    "solid": MugMarshmallowsIconSolidSharpDuotone,
    "thin": MugMarshmallowsIconThinSharpDuotone,
  },
};

export const MugMarshmallowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
