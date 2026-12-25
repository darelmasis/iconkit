import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FacePerseveringIconLight as FacePerseveringIconLightClassic, FacePerseveringIconRegular as FacePerseveringIconRegularClassic, FacePerseveringIconSolid as FacePerseveringIconSolidClassic, FacePerseveringIconThin as FacePerseveringIconThinClassic } from "../static/classic/f.js";
import { FacePerseveringIconDefault as FacePerseveringIconDefaultDuotone, FacePerseveringIconLight as FacePerseveringIconLightDuotone, FacePerseveringIconRegular as FacePerseveringIconRegularDuotone, FacePerseveringIconThin as FacePerseveringIconThinDuotone } from "../static/duotone/f.js";
import { FacePerseveringIconLight as FacePerseveringIconLightSharp, FacePerseveringIconRegular as FacePerseveringIconRegularSharp, FacePerseveringIconSolid as FacePerseveringIconSolidSharp, FacePerseveringIconThin as FacePerseveringIconThinSharp } from "../static/sharp/f.js";
import { FacePerseveringIconLight as FacePerseveringIconLightSharpDuotone, FacePerseveringIconRegular as FacePerseveringIconRegularSharpDuotone, FacePerseveringIconSolid as FacePerseveringIconSolidSharpDuotone, FacePerseveringIconThin as FacePerseveringIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FacePerseveringIconLightClassic,
    "regular": FacePerseveringIconRegularClassic,
    "solid": FacePerseveringIconSolidClassic,
    "thin": FacePerseveringIconThinClassic,
  },
  "duotone": {
    "default": FacePerseveringIconDefaultDuotone,
    "light": FacePerseveringIconLightDuotone,
    "regular": FacePerseveringIconRegularDuotone,
    "thin": FacePerseveringIconThinDuotone,
  },
  "sharp": {
    "light": FacePerseveringIconLightSharp,
    "regular": FacePerseveringIconRegularSharp,
    "solid": FacePerseveringIconSolidSharp,
    "thin": FacePerseveringIconThinSharp,
  },
  "sharp-duotone": {
    "light": FacePerseveringIconLightSharpDuotone,
    "regular": FacePerseveringIconRegularSharpDuotone,
    "solid": FacePerseveringIconSolidSharpDuotone,
    "thin": FacePerseveringIconThinSharpDuotone,
  },
};

export const FacePerseveringIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
