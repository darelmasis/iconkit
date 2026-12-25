import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsStrokeUpIconLight as MarsStrokeUpIconLightClassic, MarsStrokeUpIconRegular as MarsStrokeUpIconRegularClassic, MarsStrokeUpIconSolid as MarsStrokeUpIconSolidClassic, MarsStrokeUpIconThin as MarsStrokeUpIconThinClassic } from "../static/classic/m.js";
import { MarsStrokeUpIconDefault as MarsStrokeUpIconDefaultDuotone, MarsStrokeUpIconLight as MarsStrokeUpIconLightDuotone, MarsStrokeUpIconRegular as MarsStrokeUpIconRegularDuotone, MarsStrokeUpIconThin as MarsStrokeUpIconThinDuotone } from "../static/duotone/m.js";
import { MarsStrokeUpIconLight as MarsStrokeUpIconLightSharp, MarsStrokeUpIconRegular as MarsStrokeUpIconRegularSharp, MarsStrokeUpIconSolid as MarsStrokeUpIconSolidSharp, MarsStrokeUpIconThin as MarsStrokeUpIconThinSharp } from "../static/sharp/m.js";
import { MarsStrokeUpIconLight as MarsStrokeUpIconLightSharpDuotone, MarsStrokeUpIconRegular as MarsStrokeUpIconRegularSharpDuotone, MarsStrokeUpIconSolid as MarsStrokeUpIconSolidSharpDuotone, MarsStrokeUpIconThin as MarsStrokeUpIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsStrokeUpIconLightClassic,
    "regular": MarsStrokeUpIconRegularClassic,
    "solid": MarsStrokeUpIconSolidClassic,
    "thin": MarsStrokeUpIconThinClassic,
  },
  "duotone": {
    "default": MarsStrokeUpIconDefaultDuotone,
    "light": MarsStrokeUpIconLightDuotone,
    "regular": MarsStrokeUpIconRegularDuotone,
    "thin": MarsStrokeUpIconThinDuotone,
  },
  "sharp": {
    "light": MarsStrokeUpIconLightSharp,
    "regular": MarsStrokeUpIconRegularSharp,
    "solid": MarsStrokeUpIconSolidSharp,
    "thin": MarsStrokeUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsStrokeUpIconLightSharpDuotone,
    "regular": MarsStrokeUpIconRegularSharpDuotone,
    "solid": MarsStrokeUpIconSolidSharpDuotone,
    "thin": MarsStrokeUpIconThinSharpDuotone,
  },
};

export const MarsStrokeUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
