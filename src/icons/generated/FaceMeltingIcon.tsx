import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceMeltingIconLight as FaceMeltingIconLightClassic, FaceMeltingIconRegular as FaceMeltingIconRegularClassic, FaceMeltingIconSolid as FaceMeltingIconSolidClassic, FaceMeltingIconThin as FaceMeltingIconThinClassic } from "../static/classic/f.js";
import { FaceMeltingIconDefault as FaceMeltingIconDefaultDuotone, FaceMeltingIconLight as FaceMeltingIconLightDuotone, FaceMeltingIconRegular as FaceMeltingIconRegularDuotone, FaceMeltingIconThin as FaceMeltingIconThinDuotone } from "../static/duotone/f.js";
import { FaceMeltingIconLight as FaceMeltingIconLightSharp, FaceMeltingIconRegular as FaceMeltingIconRegularSharp, FaceMeltingIconSolid as FaceMeltingIconSolidSharp, FaceMeltingIconThin as FaceMeltingIconThinSharp } from "../static/sharp/f.js";
import { FaceMeltingIconLight as FaceMeltingIconLightSharpDuotone, FaceMeltingIconRegular as FaceMeltingIconRegularSharpDuotone, FaceMeltingIconSolid as FaceMeltingIconSolidSharpDuotone, FaceMeltingIconThin as FaceMeltingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceMeltingIconLightClassic,
    "regular": FaceMeltingIconRegularClassic,
    "solid": FaceMeltingIconSolidClassic,
    "thin": FaceMeltingIconThinClassic,
  },
  "duotone": {
    "default": FaceMeltingIconDefaultDuotone,
    "light": FaceMeltingIconLightDuotone,
    "regular": FaceMeltingIconRegularDuotone,
    "thin": FaceMeltingIconThinDuotone,
  },
  "sharp": {
    "light": FaceMeltingIconLightSharp,
    "regular": FaceMeltingIconRegularSharp,
    "solid": FaceMeltingIconSolidSharp,
    "thin": FaceMeltingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceMeltingIconLightSharpDuotone,
    "regular": FaceMeltingIconRegularSharpDuotone,
    "solid": FaceMeltingIconSolidSharpDuotone,
    "thin": FaceMeltingIconThinSharpDuotone,
  },
};

export const FaceMeltingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
