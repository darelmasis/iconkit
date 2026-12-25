import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartDiagramIconLight as ChartDiagramIconLightClassic, ChartDiagramIconRegular as ChartDiagramIconRegularClassic, ChartDiagramIconSolid as ChartDiagramIconSolidClassic, ChartDiagramIconThin as ChartDiagramIconThinClassic } from "../static/classic/c.js";
import { ChartDiagramIconDefault as ChartDiagramIconDefaultDuotone, ChartDiagramIconLight as ChartDiagramIconLightDuotone, ChartDiagramIconRegular as ChartDiagramIconRegularDuotone, ChartDiagramIconThin as ChartDiagramIconThinDuotone } from "../static/duotone/c.js";
import { ChartDiagramIconLight as ChartDiagramIconLightSharp, ChartDiagramIconRegular as ChartDiagramIconRegularSharp, ChartDiagramIconSolid as ChartDiagramIconSolidSharp, ChartDiagramIconThin as ChartDiagramIconThinSharp } from "../static/sharp/c.js";
import { ChartDiagramIconLight as ChartDiagramIconLightSharpDuotone, ChartDiagramIconRegular as ChartDiagramIconRegularSharpDuotone, ChartDiagramIconSolid as ChartDiagramIconSolidSharpDuotone, ChartDiagramIconThin as ChartDiagramIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartDiagramIconLightClassic,
    "regular": ChartDiagramIconRegularClassic,
    "solid": ChartDiagramIconSolidClassic,
    "thin": ChartDiagramIconThinClassic,
  },
  "duotone": {
    "default": ChartDiagramIconDefaultDuotone,
    "light": ChartDiagramIconLightDuotone,
    "regular": ChartDiagramIconRegularDuotone,
    "thin": ChartDiagramIconThinDuotone,
  },
  "sharp": {
    "light": ChartDiagramIconLightSharp,
    "regular": ChartDiagramIconRegularSharp,
    "solid": ChartDiagramIconSolidSharp,
    "thin": ChartDiagramIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartDiagramIconLightSharpDuotone,
    "regular": ChartDiagramIconRegularSharpDuotone,
    "solid": ChartDiagramIconSolidSharpDuotone,
    "thin": ChartDiagramIconThinSharpDuotone,
  },
};

export const ChartDiagramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
