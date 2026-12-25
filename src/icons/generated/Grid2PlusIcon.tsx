import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Grid2PlusIconLight as Grid2PlusIconLightClassic, Grid2PlusIconRegular as Grid2PlusIconRegularClassic, Grid2PlusIconSolid as Grid2PlusIconSolidClassic, Grid2PlusIconThin as Grid2PlusIconThinClassic } from "../static/classic/g.js";
import { Grid2PlusIconDefault as Grid2PlusIconDefaultDuotone, Grid2PlusIconLight as Grid2PlusIconLightDuotone, Grid2PlusIconRegular as Grid2PlusIconRegularDuotone, Grid2PlusIconThin as Grid2PlusIconThinDuotone } from "../static/duotone/g.js";
import { Grid2PlusIconLight as Grid2PlusIconLightSharp, Grid2PlusIconRegular as Grid2PlusIconRegularSharp, Grid2PlusIconSolid as Grid2PlusIconSolidSharp, Grid2PlusIconThin as Grid2PlusIconThinSharp } from "../static/sharp/g.js";
import { Grid2PlusIconLight as Grid2PlusIconLightSharpDuotone, Grid2PlusIconRegular as Grid2PlusIconRegularSharpDuotone, Grid2PlusIconSolid as Grid2PlusIconSolidSharpDuotone, Grid2PlusIconThin as Grid2PlusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Grid2PlusIconLightClassic,
    "regular": Grid2PlusIconRegularClassic,
    "solid": Grid2PlusIconSolidClassic,
    "thin": Grid2PlusIconThinClassic,
  },
  "duotone": {
    "default": Grid2PlusIconDefaultDuotone,
    "light": Grid2PlusIconLightDuotone,
    "regular": Grid2PlusIconRegularDuotone,
    "thin": Grid2PlusIconThinDuotone,
  },
  "sharp": {
    "light": Grid2PlusIconLightSharp,
    "regular": Grid2PlusIconRegularSharp,
    "solid": Grid2PlusIconSolidSharp,
    "thin": Grid2PlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": Grid2PlusIconLightSharpDuotone,
    "regular": Grid2PlusIconRegularSharpDuotone,
    "solid": Grid2PlusIconSolidSharpDuotone,
    "thin": Grid2PlusIconThinSharpDuotone,
  },
};

export const Grid2PlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
