import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotebookIconLight as NotebookIconLightClassic, NotebookIconRegular as NotebookIconRegularClassic, NotebookIconSolid as NotebookIconSolidClassic, NotebookIconThin as NotebookIconThinClassic } from "../static/classic/n.js";
import { NotebookIconDefault as NotebookIconDefaultDuotone, NotebookIconLight as NotebookIconLightDuotone, NotebookIconRegular as NotebookIconRegularDuotone, NotebookIconThin as NotebookIconThinDuotone } from "../static/duotone/n.js";
import { NotebookIconLight as NotebookIconLightSharp, NotebookIconRegular as NotebookIconRegularSharp, NotebookIconSolid as NotebookIconSolidSharp, NotebookIconThin as NotebookIconThinSharp } from "../static/sharp/n.js";
import { NotebookIconLight as NotebookIconLightSharpDuotone, NotebookIconRegular as NotebookIconRegularSharpDuotone, NotebookIconSolid as NotebookIconSolidSharpDuotone, NotebookIconThin as NotebookIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NotebookIconLightClassic,
    "regular": NotebookIconRegularClassic,
    "solid": NotebookIconSolidClassic,
    "thin": NotebookIconThinClassic,
  },
  "duotone": {
    "default": NotebookIconDefaultDuotone,
    "light": NotebookIconLightDuotone,
    "regular": NotebookIconRegularDuotone,
    "thin": NotebookIconThinDuotone,
  },
  "sharp": {
    "light": NotebookIconLightSharp,
    "regular": NotebookIconRegularSharp,
    "solid": NotebookIconSolidSharp,
    "thin": NotebookIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotebookIconLightSharpDuotone,
    "regular": NotebookIconRegularSharpDuotone,
    "solid": NotebookIconSolidSharpDuotone,
    "thin": NotebookIconThinSharpDuotone,
  },
};

export const NotebookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
