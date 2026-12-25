import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraCctvIconLight as CameraCctvIconLightClassic, CameraCctvIconRegular as CameraCctvIconRegularClassic, CameraCctvIconSolid as CameraCctvIconSolidClassic, CameraCctvIconThin as CameraCctvIconThinClassic } from "../static/classic/c.js";
import { CameraCctvIconDefault as CameraCctvIconDefaultDuotone, CameraCctvIconLight as CameraCctvIconLightDuotone, CameraCctvIconRegular as CameraCctvIconRegularDuotone, CameraCctvIconThin as CameraCctvIconThinDuotone } from "../static/duotone/c.js";
import { CameraCctvIconLight as CameraCctvIconLightSharp, CameraCctvIconRegular as CameraCctvIconRegularSharp, CameraCctvIconSolid as CameraCctvIconSolidSharp, CameraCctvIconThin as CameraCctvIconThinSharp } from "../static/sharp/c.js";
import { CameraCctvIconLight as CameraCctvIconLightSharpDuotone, CameraCctvIconRegular as CameraCctvIconRegularSharpDuotone, CameraCctvIconSolid as CameraCctvIconSolidSharpDuotone, CameraCctvIconThin as CameraCctvIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraCctvIconLightClassic,
    "regular": CameraCctvIconRegularClassic,
    "solid": CameraCctvIconSolidClassic,
    "thin": CameraCctvIconThinClassic,
  },
  "duotone": {
    "default": CameraCctvIconDefaultDuotone,
    "light": CameraCctvIconLightDuotone,
    "regular": CameraCctvIconRegularDuotone,
    "thin": CameraCctvIconThinDuotone,
  },
  "sharp": {
    "light": CameraCctvIconLightSharp,
    "regular": CameraCctvIconRegularSharp,
    "solid": CameraCctvIconSolidSharp,
    "thin": CameraCctvIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraCctvIconLightSharpDuotone,
    "regular": CameraCctvIconRegularSharpDuotone,
    "solid": CameraCctvIconSolidSharpDuotone,
    "thin": CameraCctvIconThinSharpDuotone,
  },
};

export const CameraCctvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
