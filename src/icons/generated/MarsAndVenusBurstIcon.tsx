import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsAndVenusBurstIconLight as MarsAndVenusBurstIconLightClassic, MarsAndVenusBurstIconRegular as MarsAndVenusBurstIconRegularClassic, MarsAndVenusBurstIconSolid as MarsAndVenusBurstIconSolidClassic, MarsAndVenusBurstIconThin as MarsAndVenusBurstIconThinClassic } from "../static/classic/m.js";
import { MarsAndVenusBurstIconDefault as MarsAndVenusBurstIconDefaultDuotone, MarsAndVenusBurstIconLight as MarsAndVenusBurstIconLightDuotone, MarsAndVenusBurstIconRegular as MarsAndVenusBurstIconRegularDuotone, MarsAndVenusBurstIconThin as MarsAndVenusBurstIconThinDuotone } from "../static/duotone/m.js";
import { MarsAndVenusBurstIconLight as MarsAndVenusBurstIconLightSharp, MarsAndVenusBurstIconRegular as MarsAndVenusBurstIconRegularSharp, MarsAndVenusBurstIconSolid as MarsAndVenusBurstIconSolidSharp, MarsAndVenusBurstIconThin as MarsAndVenusBurstIconThinSharp } from "../static/sharp/m.js";
import { MarsAndVenusBurstIconLight as MarsAndVenusBurstIconLightSharpDuotone, MarsAndVenusBurstIconRegular as MarsAndVenusBurstIconRegularSharpDuotone, MarsAndVenusBurstIconSolid as MarsAndVenusBurstIconSolidSharpDuotone, MarsAndVenusBurstIconThin as MarsAndVenusBurstIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsAndVenusBurstIconLightClassic,
    "regular": MarsAndVenusBurstIconRegularClassic,
    "solid": MarsAndVenusBurstIconSolidClassic,
    "thin": MarsAndVenusBurstIconThinClassic,
  },
  "duotone": {
    "default": MarsAndVenusBurstIconDefaultDuotone,
    "light": MarsAndVenusBurstIconLightDuotone,
    "regular": MarsAndVenusBurstIconRegularDuotone,
    "thin": MarsAndVenusBurstIconThinDuotone,
  },
  "sharp": {
    "light": MarsAndVenusBurstIconLightSharp,
    "regular": MarsAndVenusBurstIconRegularSharp,
    "solid": MarsAndVenusBurstIconSolidSharp,
    "thin": MarsAndVenusBurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsAndVenusBurstIconLightSharpDuotone,
    "regular": MarsAndVenusBurstIconRegularSharpDuotone,
    "solid": MarsAndVenusBurstIconSolidSharpDuotone,
    "thin": MarsAndVenusBurstIconThinSharpDuotone,
  },
};

export const MarsAndVenusBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
