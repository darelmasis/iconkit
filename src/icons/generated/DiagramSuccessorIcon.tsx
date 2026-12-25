import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramSuccessorIconLight as DiagramSuccessorIconLightClassic, DiagramSuccessorIconRegular as DiagramSuccessorIconRegularClassic, DiagramSuccessorIconSolid as DiagramSuccessorIconSolidClassic, DiagramSuccessorIconThin as DiagramSuccessorIconThinClassic } from "../static/classic/d.js";
import { DiagramSuccessorIconDefault as DiagramSuccessorIconDefaultDuotone, DiagramSuccessorIconLight as DiagramSuccessorIconLightDuotone, DiagramSuccessorIconRegular as DiagramSuccessorIconRegularDuotone, DiagramSuccessorIconThin as DiagramSuccessorIconThinDuotone } from "../static/duotone/d.js";
import { DiagramSuccessorIconLight as DiagramSuccessorIconLightSharp, DiagramSuccessorIconRegular as DiagramSuccessorIconRegularSharp, DiagramSuccessorIconSolid as DiagramSuccessorIconSolidSharp, DiagramSuccessorIconThin as DiagramSuccessorIconThinSharp } from "../static/sharp/d.js";
import { DiagramSuccessorIconLight as DiagramSuccessorIconLightSharpDuotone, DiagramSuccessorIconRegular as DiagramSuccessorIconRegularSharpDuotone, DiagramSuccessorIconSolid as DiagramSuccessorIconSolidSharpDuotone, DiagramSuccessorIconThin as DiagramSuccessorIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramSuccessorIconLightClassic,
    "regular": DiagramSuccessorIconRegularClassic,
    "solid": DiagramSuccessorIconSolidClassic,
    "thin": DiagramSuccessorIconThinClassic,
  },
  "duotone": {
    "default": DiagramSuccessorIconDefaultDuotone,
    "light": DiagramSuccessorIconLightDuotone,
    "regular": DiagramSuccessorIconRegularDuotone,
    "thin": DiagramSuccessorIconThinDuotone,
  },
  "sharp": {
    "light": DiagramSuccessorIconLightSharp,
    "regular": DiagramSuccessorIconRegularSharp,
    "solid": DiagramSuccessorIconSolidSharp,
    "thin": DiagramSuccessorIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramSuccessorIconLightSharpDuotone,
    "regular": DiagramSuccessorIconRegularSharpDuotone,
    "solid": DiagramSuccessorIconSolidSharpDuotone,
    "thin": DiagramSuccessorIconThinSharpDuotone,
  },
};

export const DiagramSuccessorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
