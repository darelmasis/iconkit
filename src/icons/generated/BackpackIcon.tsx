import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BackpackIconLight as BackpackIconLightClassic, BackpackIconRegular as BackpackIconRegularClassic, BackpackIconSolid as BackpackIconSolidClassic, BackpackIconThin as BackpackIconThinClassic } from "../static/classic/b.js";
import { BackpackIconDefault as BackpackIconDefaultDuotone, BackpackIconLight as BackpackIconLightDuotone, BackpackIconRegular as BackpackIconRegularDuotone, BackpackIconThin as BackpackIconThinDuotone } from "../static/duotone/b.js";
import { BackpackIconLight as BackpackIconLightSharp, BackpackIconRegular as BackpackIconRegularSharp, BackpackIconSolid as BackpackIconSolidSharp, BackpackIconThin as BackpackIconThinSharp } from "../static/sharp/b.js";
import { BackpackIconLight as BackpackIconLightSharpDuotone, BackpackIconRegular as BackpackIconRegularSharpDuotone, BackpackIconSolid as BackpackIconSolidSharpDuotone, BackpackIconThin as BackpackIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BackpackIconLightClassic,
    "regular": BackpackIconRegularClassic,
    "solid": BackpackIconSolidClassic,
    "thin": BackpackIconThinClassic,
  },
  "duotone": {
    "default": BackpackIconDefaultDuotone,
    "light": BackpackIconLightDuotone,
    "regular": BackpackIconRegularDuotone,
    "thin": BackpackIconThinDuotone,
  },
  "sharp": {
    "light": BackpackIconLightSharp,
    "regular": BackpackIconRegularSharp,
    "solid": BackpackIconSolidSharp,
    "thin": BackpackIconThinSharp,
  },
  "sharp-duotone": {
    "light": BackpackIconLightSharpDuotone,
    "regular": BackpackIconRegularSharpDuotone,
    "solid": BackpackIconSolidSharpDuotone,
    "thin": BackpackIconThinSharpDuotone,
  },
};

export const BackpackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
