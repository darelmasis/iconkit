import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramSubtaskIconLight as DiagramSubtaskIconLightClassic, DiagramSubtaskIconRegular as DiagramSubtaskIconRegularClassic, DiagramSubtaskIconSolid as DiagramSubtaskIconSolidClassic, DiagramSubtaskIconThin as DiagramSubtaskIconThinClassic } from "../static/classic/d.js";
import { DiagramSubtaskIconDefault as DiagramSubtaskIconDefaultDuotone, DiagramSubtaskIconLight as DiagramSubtaskIconLightDuotone, DiagramSubtaskIconRegular as DiagramSubtaskIconRegularDuotone, DiagramSubtaskIconThin as DiagramSubtaskIconThinDuotone } from "../static/duotone/d.js";
import { DiagramSubtaskIconLight as DiagramSubtaskIconLightSharp, DiagramSubtaskIconRegular as DiagramSubtaskIconRegularSharp, DiagramSubtaskIconSolid as DiagramSubtaskIconSolidSharp, DiagramSubtaskIconThin as DiagramSubtaskIconThinSharp } from "../static/sharp/d.js";
import { DiagramSubtaskIconLight as DiagramSubtaskIconLightSharpDuotone, DiagramSubtaskIconRegular as DiagramSubtaskIconRegularSharpDuotone, DiagramSubtaskIconSolid as DiagramSubtaskIconSolidSharpDuotone, DiagramSubtaskIconThin as DiagramSubtaskIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramSubtaskIconLightClassic,
    "regular": DiagramSubtaskIconRegularClassic,
    "solid": DiagramSubtaskIconSolidClassic,
    "thin": DiagramSubtaskIconThinClassic,
  },
  "duotone": {
    "default": DiagramSubtaskIconDefaultDuotone,
    "light": DiagramSubtaskIconLightDuotone,
    "regular": DiagramSubtaskIconRegularDuotone,
    "thin": DiagramSubtaskIconThinDuotone,
  },
  "sharp": {
    "light": DiagramSubtaskIconLightSharp,
    "regular": DiagramSubtaskIconRegularSharp,
    "solid": DiagramSubtaskIconSolidSharp,
    "thin": DiagramSubtaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramSubtaskIconLightSharpDuotone,
    "regular": DiagramSubtaskIconRegularSharpDuotone,
    "solid": DiagramSubtaskIconSolidSharpDuotone,
    "thin": DiagramSubtaskIconThinSharpDuotone,
  },
};

export const DiagramSubtaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
