// react
import type * as React from "react";

// state
import { type ObservableObject, observable } from "@legendapp/state";

import { errorMessage$ } from "#/modules/errorMessage/state/errorMessage";

// components
import { toast } from "sonner";
import { ErrorMessage } from "#/modules/errorMessage/components/ErrorMessage";

type Dialog = {
  content: React.ReactNode;
  contentStyle: string;
  error: React.ReactNode;
  reason: React.ReactNode;
  solution: React.ReactNode;
  isError: boolean;
  modal: boolean;
  open: boolean;
  show: (params: { content: React.ReactNode; contentStyle?: string; modal?: boolean }) => void;
  showError: (params: {
    error: React.ReactNode;
    reason?: React.ReactNode;
    solution?: React.ReactNode;
    contentStyle?: string;
  }) => void;
  showFlash: (
    title: (() => React.ReactNode) | React.ReactNode,
    description?: (() => React.ReactNode) | React.ReactNode,
    actionLabel?: string,
    actionHandler?: () => void,
    type?: string,
  ) => void;
  hide: () => void;
};

export const dialog$: ObservableObject<Dialog> = observable({
  content: "" as React.ReactNode,
  contentStyle: "",
  error: "" as React.ReactNode,
  reason: "" as React.ReactNode,
  solution: "" as React.ReactNode,
  isError: false,
  modal: false,
  open: false,
  show: ({ content, contentStyle = "", modal = false }) => {
    if (dialog$.open.peek() === false) {
      dialog$.content.set(content);
      dialog$.contentStyle.set(contentStyle);
      dialog$.modal.set(modal);
      dialog$.open.set(true);
      return;
    }
    const dispose = dialog$.open.onChange(({ value }) => {
      if (value === false) {
        dialog$.content.set(content);
        dialog$.contentStyle.set(contentStyle);
        dialog$.modal.set(modal);
        dialog$.open.set(false);
        dispose();
      }
    });
  },
  showError({ error, reason = "", solution = "", contentStyle = "" }) {
    dialog$.isError.set(true);
    if (dialog$.open.peek() === false) {
      errorMessage$.message.set(error);
      errorMessage$.reason.set(reason);
      errorMessage$.solution.set(solution);
      dialog$.contentStyle.set(contentStyle);
      dialog$.content.set(<ErrorMessage />);
      dialog$.modal.set(false);
      dialog$.open.set(true);
      return;
    }
    const dispose = dialog$.open.onChange(({ value }) => {
      if (value === false) {
        errorMessage$.message.set("");
        errorMessage$.reason.set("");
        errorMessage$.solution.set("");
        dialog$.modal.set(false);
        dialog$.content.set(null);
        dialog$.contentStyle.set("");
        dialog$.open.set(false);
        dialog$.isError.set(false);
        dispose();
      }
    });
  },
  showFlash: (
    title: (() => React.ReactNode) | React.ReactNode,
    description = "",
    actionLabel = "",
    actionHandler: () => void = () => {},
    type = "",
  ) => {
    let options = {};
    if (actionLabel !== "") {
      options = {
        action: {
          label: actionLabel,
          onClick: actionHandler,
        },
        description: description,
      };
    } else {
      options = {
        description: description,
      };
    }

    switch (type) {
      case "error":
        toast.error(title, options);
        break;
      case "warning":
        toast.warning(title, options);
        break;
      case "info":
        toast.info(title, options);
        break;
      case "success":
        toast.success(title, options);
        break;
      default:
        toast(title, options);
    }
  },
  hide: () => {
    dialog$.open.set(false);
  },
});
