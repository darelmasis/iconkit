import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MakiRollIconLight as MakiRollIconLightClassic, MakiRollIconRegular as MakiRollIconRegularClassic, MakiRollIconSolid as MakiRollIconSolidClassic, MakiRollIconThin as MakiRollIconThinClassic } from "../static/classic/m.js";
import { MakiRollIconDefault as MakiRollIconDefaultDuotone, MakiRollIconLight as MakiRollIconLightDuotone, MakiRollIconRegular as MakiRollIconRegularDuotone, MakiRollIconThin as MakiRollIconThinDuotone } from "../static/duotone/m.js";
import { MakiRollIconLight as MakiRollIconLightSharp, MakiRollIconRegular as MakiRollIconRegularSharp, MakiRollIconSolid as MakiRollIconSolidSharp, MakiRollIconThin as MakiRollIconThinSharp } from "../static/sharp/m.js";
import { MakiRollIconLight as MakiRollIconLightSharpDuotone, MakiRollIconRegular as MakiRollIconRegularSharpDuotone, MakiRollIconSolid as MakiRollIconSolidSharpDuotone, MakiRollIconThin as MakiRollIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MakiRollIconLightClassic,
    "regular": MakiRollIconRegularClassic,
    "solid": MakiRollIconSolidClassic,
    "thin": MakiRollIconThinClassic,
  },
  "duotone": {
    "default": MakiRollIconDefaultDuotone,
    "light": MakiRollIconLightDuotone,
    "regular": MakiRollIconRegularDuotone,
    "thin": MakiRollIconThinDuotone,
  },
  "sharp": {
    "light": MakiRollIconLightSharp,
    "regular": MakiRollIconRegularSharp,
    "solid": MakiRollIconSolidSharp,
    "thin": MakiRollIconThinSharp,
  },
  "sharp-duotone": {
    "light": MakiRollIconLightSharpDuotone,
    "regular": MakiRollIconRegularSharpDuotone,
    "solid": MakiRollIconSolidSharpDuotone,
    "thin": MakiRollIconThinSharpDuotone,
  },
};

export const MakiRollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
